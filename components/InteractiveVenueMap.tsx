"use client";

import { useEffect, useRef, useState } from "react";
import { ZoomIn, ZoomOut, RotateCcw, ArrowLeft } from "lucide-react";

interface InteractiveVenueMapProps {
  mapUrl: string;
  venueName: string;
  onSelectZone: () => void;
  onDeselectZone?: () => void;
}

export default function InteractiveVenueMap({
  mapUrl,
  venueName,
  onSelectZone,
  onDeselectZone,
}: InteractiveVenueMapProps) {
  const [svgHtml, setSvgHtml] = useState<string>("");
  const [defaultViewBox, setDefaultViewBox] = useState<string>("0 0 1000 1000");
  const [isZoomedToSection, setIsZoomedToSection] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Drag / pan state in SVG viewBox coordinates
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    startVb: number[];
  }>({ active: false, moved: false, startX: 0, startY: 0, startVb: [0, 0, 1000, 1000] });

  useEffect(() => {
    fetch(mapUrl)
      .then((r) => r.text())
      .then((text) => {
        const match = text.match(/viewBox=["']([^"']+)["']/i);
        if (match && match[1]) {
          setDefaultViewBox(match[1]);
        }
        setSvgHtml(text);
      })
      .catch(() => setSvgHtml(""));
  }, [mapUrl]);

  // Normalize SVG attributes once mounted so viewBox coordinates map 1:1 with getScreenCTM()
  useEffect(() => {
    const svg = containerRef.current?.querySelector("svg");
    if (!svg) return;
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    if (!svg.getAttribute("viewBox")) {
      svg.setAttribute("viewBox", defaultViewBox);
    }
  }, [svgHtml, defaultViewBox]);

  const getSvgEl = (): SVGSVGElement | null => {
    return containerRef.current?.querySelector("svg") || null;
  };

  const resetView = () => {
    const svg = getSvgEl();
    if (svg) {
      svg.setAttribute("viewBox", defaultViewBox);
    }
    setIsZoomedToSection(false);
  };

  const zoomBy = (factor: number) => {
    const svg = getSvgEl();
    if (!svg) return;
    const vb = (svg.getAttribute("viewBox") || defaultViewBox)
      .split(/[\s,]+/)
      .map(Number);
    if (vb.length !== 4 || vb.some(isNaN)) return;
    const [x, y, w, h] = vb;
    const nw = w * factor;
    const nh = h * factor;
    const nx = x + (w - nw) / 2;
    const ny = y + (h - nh) / 2;
    svg.setAttribute("viewBox", `${nx} ${ny} ${nw} ${nh}`);
    setIsZoomedToSection(true);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const svg = getSvgEl();
    if (!svg) return;
    const vb = (svg.getAttribute("viewBox") || defaultViewBox)
      .split(/[\s,]+/)
      .map(Number);
    if (vb.length !== 4 || vb.some(isNaN)) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startVb: vb,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !isZoomedToSection) return;
    const svg = getSvgEl();
    if (!svg) return;
    const dxPx = e.clientX - dragRef.current.startX;
    const dyPx = e.clientY - dragRef.current.startY;
    if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) {
      dragRef.current.moved = true;
    }
    if (!dragRef.current.moved) return;

    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const [sx, sy, sw, sh] = dragRef.current.startVb;
    const dxSvg = (dxPx / rect.width) * sw;
    const dySvg = (dyPx / rect.height) * sh;
    svg.setAttribute("viewBox", `${sx - dxSvg} ${sy - dySvg} ${sw} ${sh}`);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleSvgClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }

    const target = e.target as SVGElement | null;
    const svg = getSvgEl();
    if (!target || !svg) return;

    const tag = target.tagName.toLowerCase();
    if (!["path", "rect", "circle", "polygon", "ellipse"].includes(tag)) return;

    // 1. Autozoom 4x centered on the exact clicked point using getScreenCTM().inverse()
    if (!isZoomedToSection) {
      const vb = defaultViewBox.split(/[\s,]+/).map(Number);
      const totalW = vb[2] || 1000;
      const totalH = vb[3] || 1000;
      const ctm = svg.getScreenCTM();
      if (ctm) {
        const pt = svg.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const svgPt = pt.matrixTransform(ctm.inverse());
        const nw = totalW * 0.25;
        const nh = totalH * 0.25;
        requestAnimationFrame(() => {
          svg.setAttribute(
            "viewBox",
            `${svgPt.x - nw / 2} ${svgPt.y - nh / 2} ${nw} ${nh}`
          );
          setIsZoomedToSection(true);
        });
        return;
      }
    }

    // 2. When zoomed in, toggle seat/zone selection
    const id =
      target.getAttribute("id") ||
      target.closest("[id]")?.getAttribute("id") ||
      `seat-${Math.random().toString(36).slice(2, 7)}`;

    if (selectedIds.includes(id)) {
      target.style.fill = "";
      target.style.stroke = "";
      setSelectedIds((prev) => prev.filter((x) => x !== id));
      onDeselectZone?.();
    } else {
      target.style.fill = "#a3e635";
      target.style.stroke = "#ffffff";
      target.style.strokeWidth = "2";
      setSelectedIds((prev) => [...prev, id]);
      onSelectZone();
    }
  };

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#161616]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1d1d1d] px-4 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Mapa interactivo · {venueName}
          </p>
          <p className="text-[11px] text-zinc-500">
            {isZoomedToSection
              ? `Haz click en los asientos/zonas para seleccionar (${selectedIds.length} seleccionado${selectedIds.length === 1 ? "" : "s"})`
              : "Haz click en una zona para hacer autozoom 4x y elegir tus asientos"}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {isZoomedToSection && (
            <button
              type="button"
              onClick={resetView}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#a3e635] px-2.5 text-xs font-bold text-black hover:bg-[#bef264] transition-colors cursor-pointer mr-1"
            >
              <ArrowLeft className="size-3.5" />
              Mapa completo
            </button>
          )}
          <button
            type="button"
            onClick={() => zoomBy(1.25)}
            aria-label="Alejar"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#242424] text-white hover:bg-[#a3e635] hover:text-black transition-colors cursor-pointer"
          >
            <ZoomOut className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => zoomBy(0.8)}
            aria-label="Acercar"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#242424] text-white hover:bg-[#a3e635] hover:text-black transition-colors cursor-pointer"
          >
            <ZoomIn className="size-4" />
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Restablecer zoom"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#242424] text-white hover:bg-[#a3e635] hover:text-black transition-colors cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
          </button>
        </div>
      </div>

      <div
        className="relative h-80 w-full overflow-hidden bg-[#121212] p-3 select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {svgHtml ? (
          <div
            ref={containerRef}
            onClick={handleSvgClick}
            className="mx-auto flex h-full w-full items-center justify-center cursor-pointer [&_svg]:h-full [&_svg]:w-full [&_path]:transition-colors [&_rect]:transition-colors [&_circle]:transition-colors"
            dangerouslySetInnerHTML={{ __html: svgHtml }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-zinc-500">
            Cargando mapa...
          </div>
        )}
      </div>
    </div>
  );
}

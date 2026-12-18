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

  useEffect(() => {
    fetch(mapUrl)
      .then((r) => r.text())
      .then((text) => {
        setSvgHtml(text);
        const match = text.match(/viewBox=["']([^"']+)["']/i);
        if (match && match[1]) {
          setDefaultViewBox(match[1]);
        }
      })
      .catch(() => setSvgHtml(""));
  }, [mapUrl]);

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

  const handleSvgClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as SVGElement | null;
    const svg = getSvgEl();
    if (!target || !svg) return;

    const tag = target.tagName.toLowerCase();
    if (!["path", "rect", "circle", "polygon", "ellipse"].includes(tag)) return;

    // 1. If not zoomed yet, autozoom to the clicked element/section using getBBox()
    if (!isZoomedToSection) {
      const svgVb = (svg.getAttribute("viewBox") || defaultViewBox).split(/[\s,]+/).map(Number);
      const totalW = svgVb[2] || 1000;
      const totalH = svgVb[3] || 1000;

      const el = target as unknown as SVGGraphicsElement;
      if (el && typeof el.getBBox === "function") {
        const bbox = el.getBBox();
        if (bbox.width > 0 && bbox.height > 0 && bbox.width < totalW * 0.85 && bbox.height < totalH * 0.85) {
          const pad = Math.max(bbox.width, bbox.height) * 0.25;
          svg.setAttribute(
            "viewBox",
            `${bbox.x - pad} ${bbox.y - pad} ${bbox.width + pad * 2} ${bbox.height + pad * 2}`
          );
          setIsZoomedToSection(true);
          return;
        }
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
              : "Haz click en una zona para hacer autozoom y elegir tus asientos"}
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

      <div className="relative h-80 w-full overflow-hidden bg-[#121212] p-3">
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

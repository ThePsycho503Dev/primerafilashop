"use client";

import { useEffect, useRef, useState } from "react";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

interface InteractiveVenueMapProps {
  mapUrl: string;
  venueName: string;
  onSelectZone: () => void;
}

export default function InteractiveVenueMap({
  mapUrl,
  venueName,
  onSelectZone,
}: InteractiveVenueMapProps) {
  const [svgHtml, setSvgHtml] = useState<string>("");
  const [zoom, setZoom] = useState<number>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(mapUrl)
      .then((r) => r.text())
      .then((text) => setSvgHtml(text))
      .catch(() => setSvgHtml(""));
  }, [mapUrl]);

  const handleSvgClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as SVGElement | null;
    if (!target) return;
    const tag = target.tagName.toLowerCase();
    if (!["path", "rect", "circle", "polygon", "ellipse", "g"].includes(tag)) return;

    const id =
      target.getAttribute("id") ||
      target.closest("[id]")?.getAttribute("id") ||
      `zone-${Math.random().toString(36).slice(2, 7)}`;

    if (selectedIds.includes(id)) {
      target.style.fill = "";
      target.style.stroke = "";
      setSelectedIds((prev) => prev.filter((x) => x !== id));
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
      <div className="flex items-center justify-between border-b border-white/10 bg-[#1d1d1d] px-4 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Mapa interactivo · {venueName}
          </p>
          <p className="text-[11px] text-zinc-500">
            Haz click en una zona o mesa para seleccionarla ({selectedIds.length} seleccionada
            {selectedIds.length === 1 ? "" : "s"})
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
            aria-label="Alejar"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#242424] text-white hover:bg-[#a3e635] hover:text-black transition-colors cursor-pointer"
          >
            <ZoomOut className="size-4" />
          </button>
          <span className="min-w-12 text-center text-xs font-semibold text-zinc-300 tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
            aria-label="Acercar"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#242424] text-white hover:bg-[#a3e635] hover:text-black transition-colors cursor-pointer"
          >
            <ZoomIn className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Restablecer zoom"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#242424] text-white hover:bg-[#a3e635] hover:text-black transition-colors cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
          </button>
        </div>
      </div>

      <div className="relative h-80 w-full overflow-auto bg-[#121212] p-4">
        {svgHtml ? (
          <div
            ref={containerRef}
            onClick={handleSvgClick}
            style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
            className="mx-auto flex h-full w-full items-center justify-center transition-transform duration-200 cursor-pointer [&_svg]:max-h-full [&_svg]:w-full [&_svg]:h-auto [&_path]:transition-colors [&_rect]:transition-colors [&_circle]:transition-colors"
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

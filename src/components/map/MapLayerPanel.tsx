"use client";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import type { MapLayer } from "@/types/energy";

const LAYERS: { id: MapLayer; label: string; color: string }[] = [
  { id: "energy",  label: "Energy Status",     color: "bg-surplus" },
  { id: "solar",   label: "Solar Potential",   color: "bg-moderate" },
  { id: "grid",    label: "Grid Infrastructure", color: "bg-accent" },
  { id: "demand",  label: "Real-time Demand",  color: "bg-[#A855F7]" },
];

export function MapLayerPanel() {
  const { activeMapLayer, setActiveMapLayer } = useStore();

  return (
    <div className="glass-card p-3 w-[185px] space-y-1">
      <p className="section-label mb-2">Map Layers</p>
      {LAYERS.map((layer) => {
        const active = activeMapLayer === layer.id;
        return (
          <button
            key={layer.id}
            onClick={() => setActiveMapLayer(layer.id)}
            className={cn(
              "w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-[12px] transition-colors",
              active ? "bg-[rgba(255,255,255,0.06)]" : "hover:bg-[rgba(255,255,255,0.03)]"
            )}
          >
            <span className={cn(
              "w-2 h-2 rounded-full flex-shrink-0",
              active ? layer.color : "bg-[rgba(255,255,255,0.15)]"
            )} />
            <span className={active ? "text-[#F9FAFB]" : "text-[#64748B]"}>{layer.label}</span>
          </button>
        );
      })}
    </div>
  );
}

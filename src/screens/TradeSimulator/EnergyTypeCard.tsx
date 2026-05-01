"use client";
import { cn } from "@/lib/utils";
import type { EnergyType } from "@/types/trade";

const TYPE_CONFIG: Record<EnergyType, { icon: string; label: string; sub: string; color: string }> = {
  solar:  { icon: "☀️", label: "Solar",     sub: "PV & Concentrated",    color: "border-moderate/40 bg-moderate/8" },
  hydro:  { icon: "💧", label: "Hydro",     sub: "Reservoir & Run-off",  color: "border-[#60A5FA]/40 bg-[#60A5FA]/8" },
  gas:    { icon: "🔥", label: "Gas / LNG", sub: "Natural Gas Pipeline",  color: "border-[#F97316]/40 bg-[#F97316]/8" },
  mixed:  { icon: "⚡", label: "Mixed Optimal", sub: "AI-blended sources", color: "border-surplus/40 bg-surplus/8" },
};

interface EnergyTypeCardProps {
  type: EnergyType;
  selected: boolean;
  onSelect: (t: EnergyType) => void;
}

export function EnergyTypeCard({ type, selected, onSelect }: EnergyTypeCardProps) {
  const cfg = TYPE_CONFIG[type];
  return (
    <button
      onClick={() => onSelect(type)}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-lg border text-left transition-all",
        selected
          ? `${cfg.color} border-opacity-100`
          : "border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)] bg-transparent"
      )}
    >
      <span className="text-base">{cfg.icon}</span>
      <div>
        <p className={cn("text-[12px] font-semibold leading-none", selected ? "text-[#F9FAFB]" : "text-[#94A3B8]")}>
          {cfg.label}
        </p>
        <p className="text-[10px] text-[#64748B] mt-0.5">{cfg.sub}</p>
      </div>
    </button>
  );
}

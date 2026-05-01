"use client";
import { useTicker } from "@/hooks/useTicker";
import { cn } from "@/lib/utils";

export function AlertTicker() {
  const alerts = useTicker();
  const doubled = [...alerts, ...alerts];

  return (
    <div className="h-[34px] bg-bg-surface border-b border-[rgba(255,255,255,0.06)] overflow-hidden flex items-center relative">
      {/* Gradient fades */}
      <div className="absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-bg-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-bg-surface to-transparent z-10 pointer-events-none" />

      <div className="flex items-center animate-ticker whitespace-nowrap">
        {doubled.map((alert, i) => (
          <span key={i} className="inline-flex items-center gap-1.5 mx-6 text-[12px]">
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full flex-shrink-0",
                alert.type === "surplus" ? "bg-surplus" :
                alert.type === "deficit" ? "bg-deficit" : "bg-moderate"
              )}
            />
            <span className="text-[#94A3B8] font-medium">{alert.label}</span>
            <span className="text-[rgba(255,255,255,0.4)]">·</span>
            <span
              className={cn(
                "font-normal",
                alert.type === "surplus" ? "text-surplus" :
                alert.type === "deficit" ? "text-deficit" : "text-moderate"
              )}
            >
              {alert.message}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

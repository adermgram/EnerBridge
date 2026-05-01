"use client";
import { cn } from "@/lib/utils";
import type { TradeStep } from "@/types/trade";

interface StepIndicatorProps {
  currentStep: TradeStep;
}

const STEPS = [
  { num: 1, label: "Source" },
  { num: 2, label: "Destination" },
  { num: 3, label: "Feasibility" },
];

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-between px-2">
      {STEPS.map(({ num, label }, i) => {
        const active = currentStep === num;
        const done = currentStep > num;

        return (
          <div key={num} className="flex flex-col items-center gap-1 flex-1">
            <div className="flex items-center w-full">
              {i > 0 && (
                <div className={cn(
                  "flex-1 h-px",
                  done || active ? "bg-accent" : "bg-[rgba(255,255,255,0.1)]"
                )} />
              )}
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold border-2 flex-shrink-0 transition-all",
                active  ? "border-moderate bg-moderate/15 text-moderate" :
                done    ? "border-surplus bg-surplus/15 text-surplus" :
                          "border-[rgba(255,255,255,0.15)] text-[#64748B]"
              )}>
                {done ? "✓" : num}
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn(
                  "flex-1 h-px",
                  currentStep > num + 1 ? "bg-accent" : "bg-[rgba(255,255,255,0.1)]"
                )} />
              )}
            </div>
            <span className={cn(
              "text-[10px] font-medium",
              active ? "text-moderate" : done ? "text-surplus" : "text-[#64748B]"
            )}>
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

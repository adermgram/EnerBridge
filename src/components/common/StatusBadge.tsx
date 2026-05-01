import { cn } from "@/lib/utils";
import type { InsightType } from "@/types/ai";

const TYPE_CONFIG: Record<InsightType, { label: string; class: string; dot: string }> = {
  critical:    { label: "CRITICAL",    class: "bg-deficit/15 text-deficit border-deficit/30",   dot: "bg-deficit" },
  opportunity: { label: "OPPORTUNITY", class: "bg-surplus/15 text-surplus border-surplus/30",   dot: "bg-surplus" },
  alert:       { label: "ALERT",       class: "bg-moderate/15 text-moderate border-moderate/30", dot: "bg-moderate" },
  prediction:  { label: "PREDICTION",  class: "bg-accent/15 text-accent border-accent/30",       dot: "bg-accent" },
};

export function InsightTypeBadge({ type, className }: { type: InsightType; className?: string }) {
  const cfg = TYPE_CONFIG[type];
  return (
    <span className={cn(
      "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold border tracking-wider",
      cfg.class, className
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full", cfg.dot)} />
      {cfg.label}
    </span>
  );
}

const STATUS_CONFIG = {
  HOT:   "bg-deficit/15 text-deficit border-deficit/30",
  NEW:   "bg-surplus/15 text-surplus border-surplus/30",
  WATCH: "bg-moderate/15 text-moderate border-moderate/30",
};

export function TradeBadge({ status, className }: { status: "HOT" | "NEW" | "WATCH"; className?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold border tracking-wider",
      STATUS_CONFIG[status], className
    )}>
      {status}
    </span>
  );
}

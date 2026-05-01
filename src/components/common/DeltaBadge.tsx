import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface DeltaBadgeProps {
  value: string;
  positive?: boolean;
  neutral?: boolean;
  subtitle?: string;
  className?: string;
}

export function DeltaBadge({ value, positive, neutral, subtitle, className }: DeltaBadgeProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {!neutral && (
        positive
          ? <TrendingUp className="w-3 h-3 text-surplus" />
          : <TrendingDown className="w-3 h-3 text-deficit" />
      )}
      <span className={cn(
        "text-[11px] font-medium",
        neutral ? "text-[#94A3B8]" : positive ? "text-surplus" : "text-deficit"
      )}>
        {value}
      </span>
      {subtitle && <span className="text-[11px] text-[#64748B]">{subtitle}</span>}
    </div>
  );
}

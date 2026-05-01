import { cn } from "@/lib/utils";

interface ConfidenceBarProps {
  value: number;
  className?: string;
  showLabel?: boolean;
}

export function ConfidenceBar({ value, className, showLabel = true }: ConfidenceBarProps) {
  const color = value >= 80 ? "bg-surplus" : value >= 60 ? "bg-moderate" : "bg-deficit";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex-1 h-1 bg-[rgba(255,255,255,0.08)] rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-500", color)}
          style={{ width: `${value}%` }}
        />
      </div>
      {showLabel && (
        <span className={cn("text-[11px] font-semibold tabular-nums w-7 text-right", color.replace("bg-", "text-"))}>
          {value}%
        </span>
      )}
    </div>
  );
}

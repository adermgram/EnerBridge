import { cn } from "@/lib/utils";

export function LiveBadge({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[rgba(34,197,94,0.12)] border border-surplus/20", className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-surplus animate-pulse-ring" />
      <span className="text-[11px] font-semibold text-surplus tracking-wide">LIVE</span>
    </div>
  );
}

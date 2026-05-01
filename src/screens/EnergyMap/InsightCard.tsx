"use client";
import type { AIInsight } from "@/types/ai";
import { InsightTypeBadge } from "@/components/common/StatusBadge";
import { ConfidenceBar } from "@/components/common/ConfidenceBar";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

interface InsightCardProps {
  insight: AIInsight;
  compact?: boolean;
}

const GLOW: Record<string, string> = {
  critical:    "border-deficit/20",
  opportunity: "border-surplus/20",
  alert:       "border-moderate/20",
  prediction:  "border-accent/20",
};

const VALUE_COLOR: Record<string, string> = {
  critical:    "text-deficit",
  opportunity: "text-surplus",
  alert:       "text-moderate",
  prediction:  "text-[#60A5FA]",
};

export function InsightCard({ insight, compact = false }: InsightCardProps) {
  const timeAgo = formatDistanceToNow(new Date(insight.createdAt), { addSuffix: true });

  return (
    <div className={cn(
      "glass-card p-3 space-y-2 border",
      GLOW[insight.type],
      compact ? "p-2.5" : "p-3"
    )}>
      <div className="flex items-start justify-between gap-2">
        <InsightTypeBadge type={insight.type} />
        <ConfidenceBar value={insight.confidencePct} className="w-20 flex-shrink-0" />
      </div>

      <p className={cn("font-semibold leading-snug", compact ? "text-[13px]" : "text-[14px]")}>
        {insight.title}
      </p>

      {!compact && (
        <p className="text-[12px] text-[#94A3B8] leading-relaxed">
          {insight.description}
        </p>
      )}

      <div className="flex items-center justify-between pt-0.5">
        <div className="flex flex-col">
          <span className="text-[10px] text-[#64748B]">{insight.impactLabel}</span>
          <span className={cn("text-[13px] font-bold tabular-nums", VALUE_COLOR[insight.type])}>
            {insight.impactValue}
          </span>
        </div>
        {insight.countryName && (
          <span className="text-[10px] text-[#64748B] bg-[rgba(255,255,255,0.04)] px-2 py-0.5 rounded">
            {insight.countryName}
          </span>
        )}
        {!insight.countryName && insight.region && (
          <span className="text-[10px] text-[#64748B] bg-[rgba(255,255,255,0.04)] px-2 py-0.5 rounded">
            {insight.region}
          </span>
        )}
      </div>
    </div>
  );
}

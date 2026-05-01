"use client";
import { useAIInsights } from "@/hooks/useAIInsights";
import { InsightCard } from "./InsightCard";
import { Brain, RefreshCw, X } from "lucide-react";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";

export function AIInsightsPanel() {
  const { insights, isGenerating, refreshInsights } = useAIInsights();
  const { aiPanelOpen, toggleAIPanel } = useStore();

  return (
    <div className={cn(
      "flex-shrink-0 flex flex-col bg-bg-surface border-l border-[rgba(255,255,255,0.06)] transition-all duration-300 overflow-hidden",
      aiPanelOpen ? "w-[300px]" : "w-0"
    )}>
      {aiPanelOpen && (
        <>
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-[rgba(255,255,255,0.06)] flex-shrink-0">
            <div className="flex items-center gap-2">
              <Brain className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span className="text-[12px] font-semibold text-[#F9FAFB]">AI INSIGHTS</span>
              <span className="px-1.5 py-0.5 rounded bg-[rgba(96,165,250,0.15)] text-[#60A5FA] text-[10px] font-bold">
                {insights.length} signals
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={refreshInsights}
                disabled={isGenerating}
                className="p-1.5 rounded hover:bg-[rgba(255,255,255,0.05)] text-[#64748B] hover:text-[#94A3B8] transition-colors"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", isGenerating && "animate-spin")} />
              </button>
              <button
                onClick={toggleAIPanel}
                className="p-1.5 rounded hover:bg-[rgba(255,255,255,0.05)] text-[#64748B] hover:text-[#94A3B8] transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {isGenerating
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="glass-card p-3 space-y-2">
                    <div className="skeleton h-4 w-24" />
                    <div className="skeleton h-3 w-full" />
                    <div className="skeleton h-3 w-3/4" />
                  </div>
                ))
              : insights.map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))
            }
          </div>
        </>
      )}
    </div>
  );
}

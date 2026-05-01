"use client";
import { useStore } from "@/store";
import { MOCK_INSIGHTS } from "@/data/mock/insights";
import { useEffect } from "react";

export function useAIInsights() {
  const { insights, isGenerating, lastFetchedAt, setInsights, setGenerating, setLastFetchedAt } = useStore();

  useEffect(() => {
    if (insights.length === 0) {
      setInsights(MOCK_INSIGHTS);
      setLastFetchedAt(new Date().toISOString());
    }
  }, []);

  async function refreshInsights() {
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1500));
    setInsights(
      MOCK_INSIGHTS.map((ins) => ({
        ...ins,
        createdAt: new Date().toISOString(),
        confidencePct: Math.min(98, ins.confidencePct + Math.round((Math.random() - 0.5) * 6)),
      }))
    );
    setLastFetchedAt(new Date().toISOString());
    setGenerating(false);
  }

  return { insights: insights.length > 0 ? insights : MOCK_INSIGHTS, isGenerating, lastFetchedAt, refreshInsights };
}

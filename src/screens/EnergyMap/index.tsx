"use client";
import dynamic from "next/dynamic";
import { Bell, Search, Brain } from "lucide-react";
import { AlertTicker } from "@/components/layout/AlertTicker";
import { MapLayerPanel } from "@/components/map/MapLayerPanel";
import { MapLegend } from "@/components/map/MapLegend";
import { MapStatsBar } from "@/components/map/MapStatsBar";
import { AIInsightsPanel } from "./AIInsightsPanel";
import { AnalyticsStrip } from "./AnalyticsStrip";
import { LiveBadge } from "@/components/common/LiveBadge";
import { useStore } from "@/store";
import { useLiveClock } from "@/hooks/useLiveClock";

const AfricaMap = dynamic(
  () => import("@/components/map/AfricaMap").then((m) => m.AfricaMap),
  { ssr: false, loading: () => <div className="flex-1 bg-bg-deep animate-pulse" /> }
);

export function EnergyMapScreen() {
  const { toggleAIPanel, aiPanelOpen } = useStore();
  const clockStr = useLiveClock();

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Alert ticker */}
      <AlertTicker />

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[rgba(255,255,255,0.06)] bg-bg-surface flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold text-[#F9FAFB]">⚡ ENERBRIDGE AI</span>
          <span className="text-[rgba(255,255,255,0.2)]">|</span>
          <span className="text-[12px] text-[#94A3B8]">Energy Intelligence Map</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-[#64748B] tabular-nums">{clockStr}</span>
          <button className="p-1.5 text-[#64748B] hover:text-[#94A3B8] relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-deficit rounded-full" />
          </button>
          <button className="p-1.5 text-[#64748B] hover:text-[#94A3B8]">
            <Search className="w-4 h-4" />
          </button>
          <LiveBadge />
          <button
            onClick={toggleAIPanel}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
              aiPanelOpen
                ? "bg-[rgba(96,165,250,0.15)] text-[#60A5FA] border border-[rgba(96,165,250,0.3)]"
                : "bg-[rgba(255,255,255,0.05)] text-[#64748B] border border-[rgba(255,255,255,0.08)] hover:text-[#94A3B8]"
            }`}
          >
            <Brain className="w-3 h-3" />
            AI Insights
          </button>
        </div>
      </div>

      {/* Main content row */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map area */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* Stats bar */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
            <MapStatsBar />
          </div>

          {/* Layer panel */}
          <div className="absolute top-3 left-3 z-10">
            <MapLayerPanel />
          </div>

          {/* Legend */}
          <div className="absolute bottom-3 left-3 z-10">
            <MapLegend />
          </div>

          {/* Map */}
          <div className="flex-1">
            <AfricaMap interactive={true} />
          </div>
        </div>

        {/* AI Panel */}
        <AIInsightsPanel />
      </div>

      {/* Analytics strip */}
      <AnalyticsStrip />
    </div>
  );
}

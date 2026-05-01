"use client";
import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { useStore } from "@/store";
import { MiniSparkline } from "@/components/charts/MiniSparkline";
import { CONTINENTAL_TIMESERIES } from "@/data/mock/timeseries";

const genData = CONTINENTAL_TIMESERIES.slice(-10).map((p) => p.generationGW);
const tradeData = [24,26,23,28,27,30,31,29,33,34];
const priceData = CONTINENTAL_TIMESERIES.slice(-10).map((p) => p.priceUSDPerMWh);
const defData = [64,63,65,64,66,65,67,66,68,67];

const MINI_STATS = [
  { label: "TOTAL GENERATION", value: "148.2 GW", delta: "+4.3%", positive: true, data: genData, color: "#22C55E" },
  { label: "TRADE VOLUME",     value: "$2,412M",  delta: "+11.7%", positive: true, data: tradeData, color: "#3B82F6" },
  { label: "AVG PRICE $/MWH",  value: "41.8",     delta: "+2.1%", positive: false, data: priceData, color: "#F59E0B" },
  { label: "DEFICIT COVERAGE", value: "67.4%",    delta: "+8.2%", positive: true, data: defData,  color: "#EF4444" },
];

const TABS = ["Overview", "Prices", "Demand", "Forecast"];

export function AnalyticsStrip() {
  const { analyticsStripExpanded, setAnalyticsStripExpanded } = useStore();
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="flex-shrink-0 bg-bg-surface border-t border-[rgba(255,255,255,0.06)]">
      {/* Tab row + toggle */}
      <div className="flex items-center justify-between px-3 border-b border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center gap-0.5">
          <span className="text-[11px] font-semibold text-[#94A3B8] mr-3 uppercase tracking-wider">
            📊 Analytics Overview
          </span>
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 text-[11px] font-medium transition-colors border-b-2 ${
                activeTab === tab
                  ? "text-[#F9FAFB] border-accent"
                  : "text-[#64748B] border-transparent hover:text-[#94A3B8]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <button
          onClick={() => setAnalyticsStripExpanded(!analyticsStripExpanded)}
          className="p-1.5 text-[#64748B] hover:text-[#94A3B8] transition-colors"
        >
          {analyticsStripExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 divide-x divide-[rgba(255,255,255,0.06)]">
        {MINI_STATS.map(({ label, value, delta, positive, data, color }) => (
          <div key={label} className="px-4 py-2.5 space-y-1">
            <p className="section-label">{label}</p>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[18px] font-bold tabular-nums text-[#F9FAFB]">{value}</span>
                <span className={`ml-1.5 text-[11px] font-medium ${positive ? "text-surplus" : "text-deficit"}`}>
                  {positive ? "↑" : "↓"} {delta}
                </span>
              </div>
            </div>
            <MiniSparkline data={data} color={color} height={28} />
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { Download, Filter } from "lucide-react";
import { KPIRow } from "./KPIRow";
import { EnergyBalanceChart } from "./EnergyBalanceChart";
import { PriceDemandFlow } from "./PriceDemandFlow";
import { OpportunityMatrix } from "./OpportunityMatrix";
import { LiveBadge } from "@/components/common/LiveBadge";
import { Zap } from "lucide-react";

const TABS = ["Overview", "Generation", "Prices", "Forecast", "Reports"];

export function AnalyticsScreen() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[rgba(255,255,255,0.06)] bg-bg-surface flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[12px] font-semibold text-[#F9FAFB]">ENERBRIDGE AI</span>
          </div>
          <span className="text-[rgba(255,255,255,0.15)]">|</span>
          <span className="text-[12px] text-[#94A3B8]">Analytics & Forecasting</span>
          <div className="flex items-center gap-0.5">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded text-[12px] font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-accent text-white"
                    : "text-[#64748B] hover:text-[#94A3B8] hover:bg-[rgba(255,255,255,0.04)]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded text-[11px] font-medium bg-[rgba(255,255,255,0.05)] text-[#94A3B8] border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.08)] transition-colors">
            Last 30 days ▾
          </button>
          <button className="p-1.5 text-[#64748B] hover:text-[#94A3B8]"><Download className="w-4 h-4" /></button>
          <button className="p-1.5 text-[#64748B] hover:text-[#94A3B8]"><Filter className="w-4 h-4" /></button>
          <LiveBadge />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* KPI row */}
        <KPIRow />

        {/* Section label */}
        <div className="px-4 pt-4 pb-1">
          <p className="section-label">Continental Energy Balance</p>
        </div>
        <EnergyBalanceChart />

        {/* Section label */}
        <div className="px-4 pb-1">
          <p className="section-label">Price · Demand · Trade Flow</p>
        </div>
        <PriceDemandFlow />

        {/* Section label */}
        <div className="px-4 pb-1">
          <p className="section-label">AI-Identified Opportunities</p>
        </div>
        <OpportunityMatrix />
      </div>
    </div>
  );
}

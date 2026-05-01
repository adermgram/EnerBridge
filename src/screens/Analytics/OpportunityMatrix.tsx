"use client";
import { TRADE_OPPORTUNITIES } from "@/data/mock/opportunities";
import { TradeBadge } from "@/components/common/StatusBadge";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function OpportunityMatrix() {
  return (
    <div className="px-4 pb-4">
      <div className="glass-card overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(255,255,255,0.06)]">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-[#F9FAFB]">🤖 AI Trade Opportunity Matrix</span>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-surplus/15 text-surplus border border-surplus/20">
            {TRADE_OPPORTUNITIES.length} active signals
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                {["ROUTE", "TYPE", "VOLUME", "EST. REVENUE", "PRICE Δ", "AI CONFIDENCE", "STATUS", ""].map((h) => (
                  <th key={h} className="px-4 py-2 text-left section-label">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TRADE_OPPORTUNITIES.map((opp) => (
                <tr
                  key={opp.id}
                  className="border-b border-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#F9FAFB]">
                      {opp.sourceName}
                      <ArrowRight className="w-3 h-3 text-[#64748B]" />
                      {opp.destName}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-[#94A3B8] capitalize">{opp.energyType.replace("gas", "Gas/LNG")}</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-accent tabular-nums">{opp.volumeMW.toLocaleString()} MW</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-surplus tabular-nums">${opp.estRevenueM.toFixed(1)}M</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-moderate tabular-nums">+${opp.priceChangePct}/MWh</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-surplus"
                          style={{ width: `${opp.confidencePct}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-surplus font-semibold">{opp.confidencePct}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <TradeBadge status={opp.status} />
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/simulator`}
                      className="px-3 py-1.5 rounded text-[11px] font-medium bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30 transition-colors whitespace-nowrap"
                    >
                      Simulate →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

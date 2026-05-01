"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GlassCard } from "@/components/common/GlassCard";
import { PRICE_TIMESERIES, REGIONAL_DEMAND, TRADE_FLOW_BARS } from "@/data/mock/timeseries";
import { CHART_THEME } from "@/components/charts/ChartWrapper";
import { StackedBarChart } from "@/components/charts/BarChartStacked";

export function PriceDemandFlow() {
  const maxDemand = Math.max(...REGIONAL_DEMAND.map((r) => r.demandGW));

  return (
    <div className="grid grid-cols-3 gap-4 px-4 pb-4">
      {/* Price trends */}
      <GlassCard>
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-[12px] font-semibold text-[#F9FAFB]">Price Trends — $/MWh</p>
            <p className="text-[10px] text-[#64748B]">By region, last 30 days</p>
          </div>
          <div className="text-right">
            <p className="text-[18px] font-bold text-moderate tabular-nums">$41.8</p>
            <p className="text-[10px] text-surplus">+2.1%</p>
          </div>
        </div>
        <div style={{ height: 130 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={PRICE_TIMESERIES} margin={{ top: 2, right: 4, left: -28, bottom: 0 }}>
              <CartesianGrid {...CHART_THEME.grid} vertical={false} />
              <XAxis dataKey="date" {...CHART_THEME.axis} axisLine={false} tickLine={false} interval={2} />
              <YAxis {...CHART_THEME.axis} axisLine={false} tickLine={false} domain={[28, 50]} />
              <Tooltip {...CHART_THEME.tooltip} />
              <Line type="monotone" dataKey="westAfrica"  name="West Africa"  stroke="#F59E0B" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="eastAfrica"  name="East Africa"  stroke="#22C55E" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="northAfrica" name="North Africa" stroke="#3B82F6" strokeWidth={1.5} dot={false} />
              <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: "10px", color: "#94A3B8" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Regional demand */}
      <GlassCard>
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-[12px] font-semibold text-[#F9FAFB]">Regional Demand (GW)</p>
            <p className="text-[10px] text-[#64748B]">Current load by region</p>
          </div>
        </div>
        <div className="space-y-2">
          {REGIONAL_DEMAND.map(({ region, demandGW, color }) => (
            <div key={region} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#94A3B8]">{region}</span>
                <span className="font-semibold tabular-nums" style={{ color }}>{demandGW} GW</span>
              </div>
              <div className="h-1.5 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${(demandGW / maxDemand) * 100}%`, background: color }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Trade flow */}
      <GlassCard>
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-[12px] font-semibold text-[#F9FAFB]">30-Day Trade Flow</p>
            <p className="text-[10px] text-[#64748B]">Volume by energy type (GWh)</p>
          </div>
          <div className="text-right">
            <p className="text-[18px] font-bold text-[#60A5FA] tabular-nums">58.4 TWh</p>
            <p className="text-[10px] text-surplus">+9.4%</p>
          </div>
        </div>
        <StackedBarChart data={TRADE_FLOW_BARS} height={130} />
      </GlassCard>
    </div>
  );
}

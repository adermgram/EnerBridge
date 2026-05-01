"use client";
import { AreaChart } from "@/components/charts/AreaChart";
import { DonutChart } from "@/components/charts/DonutChart";
import { CONTINENTAL_TIMESERIES } from "@/data/mock/timeseries";
import { CHART_COLORS } from "@/components/charts/ChartWrapper";

const chartData = CONTINENTAL_TIMESERIES.map((p) => ({
  month: p.month.slice(5),
  generationGW: p.generationGW,
  demandGW: p.demandGW,
  forecastGW: p.isForecast ? p.generationGW : undefined,
}));

const ENERGY_MIX = [
  { name: "Solar 28%",  value: 28, color: CHART_COLORS.solar },
  { name: "Hydro 24%",  value: 24, color: CHART_COLORS.hydro },
  { name: "Gas 22%",    value: 22, color: CHART_COLORS.gas },
  { name: "Coal 14%",   value: 14, color: CHART_COLORS.coal },
  { name: "Wind 9%",    value: 9,  color: CHART_COLORS.wind },
  { name: "Other 3%",   value: 3,  color: CHART_COLORS.other },
];

export function EnergyBalanceChart() {
  return (
    <div className="grid grid-cols-[1fr_280px] gap-4 p-4">
      {/* Main chart */}
      <div className="glass-card p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[13px] font-semibold text-[#F9FAFB]">Continental Energy Balance — 30 Days</p>
            <p className="text-[11px] text-[#64748B]">Total generation vs demand across 54 African nations (GW)</p>
          </div>
          <div className="text-right">
            <p className="text-[20px] font-bold text-surplus tabular-nums">+14.2 GW</p>
            <p className="text-[10px] text-surplus">↑ Net surplus today</p>
          </div>
        </div>
        <AreaChart
          data={chartData}
          xKey="month"
          height={200}
          yUnit="GW"
          series={[
            { key: "generationGW", label: "Generation", color: CHART_COLORS.generation },
            { key: "demandGW",     label: "Demand",     color: CHART_COLORS.demand },
            { key: "forecastGW",   label: "AI Forecast", color: CHART_COLORS.forecast, dashed: true },
          ]}
        />
      </div>

      {/* Energy mix */}
      <div className="glass-card p-4 space-y-2">
        <div>
          <p className="text-[13px] font-semibold text-[#F9FAFB]">Energy Mix</p>
          <p className="text-[11px] text-[#64748B]">Generation sources, all nations</p>
        </div>
        <div className="relative">
          <DonutChart data={ENERGY_MIX} height={180} />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ top: "-12px" }}>
            <div className="text-center">
              <p className="text-[22px] font-bold text-[#F9FAFB] tabular-nums leading-none">148 GW</p>
              <p className="text-[10px] text-[#64748B]">TOTAL</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

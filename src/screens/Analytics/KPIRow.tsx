"use client";
import { MiniSparkline } from "@/components/charts/MiniSparkline";

const KPI_DATA = [
  {
    label: "TOTAL GENERATION",
    value: "148.2 GW",
    delta: "↑ 4.3% vs yesterday",
    positive: true,
    data: [140, 141, 142, 143, 142, 144, 145, 146, 147, 148],
    color: "#22C55E",
  },
  {
    label: "24H TRADE VOLUME",
    value: "$2.41B",
    delta: "↑ 11.7% vs last week",
    positive: true,
    data: [1.9, 2.0, 2.1, 2.0, 2.2, 2.1, 2.3, 2.2, 2.4, 2.41],
    color: "#3B82F6",
  },
  {
    label: "AVG PRICE / MWH",
    value: "$41.80",
    delta: "↓ 2.1% vs last week",
    positive: false,
    data: [44, 43, 43, 42, 43, 42, 42, 41, 42, 41.8],
    color: "#F59E0B",
  },
  {
    label: "ACTIVE DEFICITS",
    value: "8 Nations",
    delta: "↑ 1 since Monday",
    positive: false,
    data: [6, 7, 7, 8, 7, 8, 8, 7, 8, 8],
    color: "#EF4444",
    valueColor: "text-deficit",
  },
  {
    label: "OPEN TRADE ROUTES",
    value: "32",
    delta: "↑ 6 new today",
    positive: true,
    data: [24, 25, 26, 26, 27, 28, 28, 30, 31, 32],
    color: "#3B82F6",
  },
  {
    label: "AI FORECAST ACCURACY",
    value: "94.7%",
    delta: "↑ 1.2% this month",
    positive: true,
    data: [92, 93, 93, 94, 93, 94, 94, 95, 94, 94.7],
    color: "#A855F7",
  },
];

export function KPIRow() {
  return (
    <div className="grid grid-cols-6 divide-x divide-[rgba(255,255,255,0.06)] border-b border-[rgba(255,255,255,0.06)]">
      {KPI_DATA.map(({ label, value, delta, positive, data, color, valueColor }) => (
        <div key={label} className="px-4 py-3 space-y-1">
          <p className="section-label">{label}</p>
          <p className={`text-[22px] font-bold tabular-nums leading-none ${valueColor ?? "text-[#F9FAFB]"}`}>
            {value}
          </p>
          <p className={`text-[11px] font-medium ${positive ? "text-surplus" : "text-deficit"}`}>
            {delta}
          </p>
          <MiniSparkline data={data} color={color} height={24} />
        </div>
      ))}
    </div>
  );
}

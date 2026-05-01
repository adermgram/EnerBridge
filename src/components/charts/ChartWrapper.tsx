"use client";
import { ResponsiveContainer } from "recharts";

interface ChartWrapperProps {
  children: React.ReactNode;
  height?: number | string;
  className?: string;
}

export const CHART_COLORS = {
  generation: "#22C55E",
  demand:     "#EF4444",
  forecast:   "#3B82F6",
  renewable:  "#F59E0B",
  solar:      "#FCD34D",
  hydro:      "#60A5FA",
  gas:        "#F97316",
  wind:       "#A78BFA",
  coal:       "#6B7280",
  other:      "#94A3B8",
};

export const CHART_THEME = {
  grid:       { stroke: "rgba(255,255,255,0.05)", strokeDasharray: "4 4" },
  axis:       { stroke: "rgba(255,255,255,0.1)", tick: { fill: "#64748B", fontSize: 10 } },
  tooltip: {
    contentStyle: {
      background: "#162033",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "8px",
      fontSize: "12px",
      color: "#F9FAFB",
      boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    },
    labelStyle: { color: "#94A3B8", marginBottom: "4px", fontWeight: 500 },
    itemStyle:  { color: "#F9FAFB", padding: "2px 0" },
  },
};

export function ChartWrapper({ children, height = 200, className }: ChartWrapperProps) {
  return (
    <div className={className} style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        {children as React.ReactElement}
      </ResponsiveContainer>
    </div>
  );
}

"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { ChartWrapper, CHART_THEME, CHART_COLORS } from "./ChartWrapper";

interface StackedBarProps {
  data: { day: string; solar: number; hydro: number; gas: number; other: number }[];
  height?: number;
  className?: string;
}

export function StackedBarChart({ data, height = 160, className }: StackedBarProps) {
  return (
    <ChartWrapper height={height} className={className}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }} barSize={18}>
        <CartesianGrid {...CHART_THEME.grid} vertical={false} />
        <XAxis dataKey="day" {...CHART_THEME.axis} axisLine={false} tickLine={false} />
        <YAxis {...CHART_THEME.axis} axisLine={false} tickLine={false} width={40} />
        <Tooltip {...CHART_THEME.tooltip} />
        <Bar dataKey="solar" stackId="a" fill={CHART_COLORS.solar}  radius={[0,0,0,0]} />
        <Bar dataKey="hydro" stackId="a" fill={CHART_COLORS.hydro}  />
        <Bar dataKey="gas"   stackId="a" fill={CHART_COLORS.gas}    />
        <Bar dataKey="other" stackId="a" fill={CHART_COLORS.other}  radius={[3,3,0,0]} />
      </BarChart>
    </ChartWrapper>
  );
}

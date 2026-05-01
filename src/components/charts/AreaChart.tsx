"use client";
import {
  AreaChart as ReAreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend,
} from "recharts";
import { ChartWrapper, CHART_THEME } from "./ChartWrapper";

interface DataPoint {
  [key: string]: string | number | boolean | undefined;
}

interface SeriesConfig {
  key: string;
  label: string;
  color: string;
  dashed?: boolean;
}

interface AreaChartProps {
  data: DataPoint[];
  series: SeriesConfig[];
  xKey: string;
  height?: number;
  yUnit?: string;
  className?: string;
}

export function AreaChart({ data, series, xKey, height = 200, yUnit = "GW", className }: AreaChartProps) {
  return (
    <ChartWrapper height={height} className={className}>
      <ReAreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={s.color} stopOpacity={0.25} />
              <stop offset="95%" stopColor={s.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid {...CHART_THEME.grid} vertical={false} />
        <XAxis
          dataKey={xKey}
          {...CHART_THEME.axis}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          {...CHART_THEME.axis}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v: unknown) => `${v}`}
          unit={` ${yUnit}`}
          width={55}
        />
        <Tooltip {...CHART_THEME.tooltip} />
        {series.map((s) => (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            strokeWidth={s.dashed ? 1.5 : 2}
            strokeDasharray={s.dashed ? "5 4" : undefined}
            fill={s.dashed ? "none" : `url(#grad-${s.key})`}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        ))}
        <Legend
          iconType="circle"
          iconSize={6}
          wrapperStyle={{ fontSize: "11px", color: "#94A3B8", paddingTop: "8px" }}
        />
      </ReAreaChart>
    </ChartWrapper>
  );
}

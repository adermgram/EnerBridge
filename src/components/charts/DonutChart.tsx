"use client";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { ChartWrapper, CHART_THEME } from "./ChartWrapper";

interface DonutSlice {
  name: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DonutSlice[];
  centerLabel?: string;
  centerValue?: string;
  height?: number;
  className?: string;
}

export function DonutChart({ data, centerLabel, centerValue, height = 200, className }: DonutChartProps) {
  return (
    <ChartWrapper height={height} className={className}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          innerRadius="55%"
          outerRadius="75%"
          startAngle={90}
          endAngle={-270}
          paddingAngle={2}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          {...CHART_THEME.tooltip}
          formatter={(val: unknown) => [`${val}%`, ""]}
        />
        <Legend
          iconType="circle"
          iconSize={6}
          wrapperStyle={{ fontSize: "10px", color: "#94A3B8" }}
          formatter={(val: unknown) => <span style={{ color: "#94A3B8", fontSize: "10px" }}>{val as string}</span>}
        />
        {/* Center text via foreignObject is tricky in recharts; use label prop */}
      </PieChart>
    </ChartWrapper>
  );
}

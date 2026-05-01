export function formatGW(value: number): string {
  if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(1)}TW`;
  if (Math.abs(value) < 0.1) return `${(value * 1000).toFixed(0)}MW`;
  return `${value.toFixed(1)}GW`;
}

export function formatMW(value: number): string {
  if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(1)}GW`;
  return `${value.toFixed(0)}MW`;
}

export function formatUSD(value: number): string {
  if (Math.abs(value) >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
  if (Math.abs(value) >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toFixed(0)}`;
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(decimals)}%`;
}

export function formatDelta(value: number, unit: string = "GW"): string {
  const sign = value >= 0 ? "+" : "";
  if (unit === "GW") return `${sign}${formatGW(Math.abs(value)).replace("GW", "")}GW`;
  return `${sign}${value.toFixed(2)}${unit}`;
}

export function formatMillions(value: number): string {
  if (value >= 1_000) return `$${(value / 1_000).toFixed(2)}B`;
  return `$${value.toFixed(1)}M`;
}

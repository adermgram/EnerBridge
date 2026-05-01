import type { TimeseriesPoint } from "@/types/energy";

function gen(base: number, variance: number, trend: number = 0): number {
  return parseFloat((base + variance * (Math.random() - 0.5) * 2 + trend).toFixed(2));
}

export const CONTINENTAL_TIMESERIES: TimeseriesPoint[] = [
  { month: "2024-02", generationGW: 142.1, demandGW: 138.4, renewablesGW: 38.2, priceUSDPerMWh: 40.2 },
  { month: "2024-03", generationGW: 143.8, demandGW: 139.1, renewablesGW: 39.0, priceUSDPerMWh: 39.8 },
  { month: "2024-04", generationGW: 144.2, demandGW: 138.8, renewablesGW: 40.1, priceUSDPerMWh: 38.5 },
  { month: "2024-05", generationGW: 145.0, demandGW: 140.2, renewablesGW: 41.5, priceUSDPerMWh: 39.1 },
  { month: "2024-06", generationGW: 144.8, demandGW: 141.5, renewablesGW: 40.8, priceUSDPerMWh: 40.5 },
  { month: "2024-07", generationGW: 143.5, demandGW: 142.1, renewablesGW: 38.9, priceUSDPerMWh: 41.8 },
  { month: "2024-08", generationGW: 144.1, demandGW: 141.8, renewablesGW: 39.2, priceUSDPerMWh: 41.2 },
  { month: "2024-09", generationGW: 145.5, demandGW: 140.5, renewablesGW: 41.8, priceUSDPerMWh: 40.1 },
  { month: "2024-10", generationGW: 146.2, demandGW: 141.0, renewablesGW: 42.5, priceUSDPerMWh: 39.8 },
  { month: "2024-11", generationGW: 146.8, demandGW: 142.8, renewablesGW: 42.0, priceUSDPerMWh: 40.5 },
  { month: "2024-12", generationGW: 147.5, demandGW: 143.5, renewablesGW: 41.5, priceUSDPerMWh: 41.5 },
  { month: "2025-01", generationGW: 146.8, demandGW: 144.2, renewablesGW: 40.8, priceUSDPerMWh: 42.1 },
  { month: "2025-02", generationGW: 147.1, demandGW: 143.8, renewablesGW: 41.2, priceUSDPerMWh: 41.5 },
  { month: "2025-03", generationGW: 147.8, demandGW: 144.0, renewablesGW: 42.0, priceUSDPerMWh: 40.8 },
  { month: "2025-04", generationGW: 148.2, demandGW: 134.0, renewablesGW: 42.8, priceUSDPerMWh: 41.8, isForecast: false },
  { month: "2025-05", generationGW: 148.8, demandGW: 135.2, renewablesGW: 43.5, priceUSDPerMWh: 42.2, isForecast: true },
  { month: "2025-06", generationGW: 149.5, demandGW: 136.8, renewablesGW: 44.2, priceUSDPerMWh: 42.8, isForecast: true },
  { month: "2025-07", generationGW: 150.2, demandGW: 138.0, renewablesGW: 45.0, priceUSDPerMWh: 43.5, isForecast: true },
  { month: "2025-08", generationGW: 151.0, demandGW: 139.2, renewablesGW: 45.8, priceUSDPerMWh: 44.1, isForecast: true },
  { month: "2025-09", generationGW: 151.8, demandGW: 140.5, renewablesGW: 46.5, priceUSDPerMWh: 44.8, isForecast: true },
];

export const REGIONAL_DEMAND = [
  { region: "North Africa", demandGW: 48.2, color: "#3B82F6" },
  { region: "West Africa",  demandGW: 39.1, color: "#22C55E" },
  { region: "East Africa",  demandGW: 26.4, color: "#F59E0B" },
  { region: "Central Africa", demandGW: 16.8, color: "#A855F7" },
  { region: "Southern Africa", demandGW: 44.1, color: "#EF4444" },
];

export const PRICE_TIMESERIES = [
  { date: "2/4", westAfrica: 38, eastAfrica: 41, northAfrica: 32 },
  { date: "5/4", westAfrica: 40, eastAfrica: 39, northAfrica: 34 },
  { date: "8/4", westAfrica: 37, eastAfrica: 42, northAfrica: 33 },
  { date: "11/4", westAfrica: 39, eastAfrica: 44, northAfrica: 35 },
  { date: "14/4", westAfrica: 41, eastAfrica: 43, northAfrica: 36 },
  { date: "17/4", westAfrica: 43, eastAfrica: 40, northAfrica: 38 },
  { date: "20/4", westAfrica: 42, eastAfrica: 38, northAfrica: 40 },
  { date: "23/4", westAfrica: 44, eastAfrica: 41, northAfrica: 42 },
  { date: "26/4", westAfrica: 41, eastAfrica: 43, northAfrica: 41 },
  { date: "29/4", westAfrica: 45, eastAfrica: 42, northAfrica: 43 },
];

export const TRADE_FLOW_BARS = [
  { day: "Thu", solar: 120, hydro: 85, gas: 95, other: 40 },
  { day: "Fri", solar: 135, hydro: 90, gas: 100, other: 45 },
  { day: "Sat", solar: 110, hydro: 88, gas: 88, other: 38 },
  { day: "Sun", solar: 95,  hydro: 82, gas: 78, other: 35 },
  { day: "Mon", solar: 145, hydro: 92, gas: 110, other: 48 },
  { day: "Tue", solar: 155, hydro: 95, gas: 105, other: 50 },
  { day: "Wed", solar: 148, hydro: 93, gas: 108, other: 47 },
];

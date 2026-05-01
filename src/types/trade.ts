export type EnergyType = "solar" | "hydro" | "gas" | "mixed";
export type RouteStatus = "active" | "proposed" | "maintenance";
export type TradeStep = 1 | 2 | 3;

export interface TradeRoute {
  id: string;
  sourceCode: string;
  destinationCode: string;
  capacityMW: number;
  currentFlowMW: number;
  utilizationPercent: number;
  distanceKm: number;
  tariffUSDPerMWh: number;
  status: RouteStatus;
  type: "hvdc" | "hvac" | "proposed";
  operator: string;
}

export interface TradeOpportunity {
  id: string;
  sourceCode: string;
  sourceName: string;
  destCode: string;
  destName: string;
  energyType: EnergyType;
  volumeMW: number;
  estRevenueM: number;
  priceChangePct: number;
  confidencePct: number;
  status: "HOT" | "NEW" | "WATCH";
}

export interface TradeSimulationResult {
  id: string;
  sourceCode: string;
  sourceName: string;
  destCode: string;
  destName: string;
  energyType: EnergyType;
  volumeMW: number;
  distanceKm: number;
  baseCostUSD: number;
  transmissionLossUSD: number;
  tariffUSD: number;
  totalCostUSD: number;
  costPerMWhUSD: number;
  estimatedRevenueUSD: number;
  netProfitUSD: number;
  viabilityScore: number;
  recommendation: string;
  risks: string[];
  simulatedAt: string;
}

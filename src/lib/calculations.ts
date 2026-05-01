import type { CountryEnergy } from "@/types/energy";
import type { EnergyType, TradeSimulationResult } from "@/types/trade";

export function computeTradeSimulation(
  source: CountryEnergy,
  dest: CountryEnergy,
  volumeMW: number,
  energyType: EnergyType
): TradeSimulationResult {
  const distanceKm = getDistanceKm(source.lat, source.lng, dest.lat, dest.lng);
  const tariffPerMWh = 12 + Math.random() * 8;
  const lossRate = 0.05 + (distanceKm / 10000) * 0.1;
  const hoursPerYear = 8760;
  const capacityFactor = 0.75;

  const annualEnergyMWh = volumeMW * hoursPerYear * capacityFactor;
  const lossedEnergyMWh = annualEnergyMWh * lossRate;
  const deliveredEnergyMWh = annualEnergyMWh - lossedEnergyMWh;

  const baseCostUSD = deliveredEnergyMWh * tariffPerMWh * 0.6;
  const transmissionLossUSD = lossedEnergyMWh * tariffPerMWh;
  const tariffUSD = deliveredEnergyMWh * tariffPerMWh * 0.3;
  const totalCostUSD = baseCostUSD + transmissionLossUSD + tariffUSD;
  const costPerMWh = totalCostUSD / deliveredEnergyMWh;
  const estimatedRevenueUSD = deliveredEnergyMWh * (dest.electricityTariffUSDPerKWh * 1000);
  const netProfitUSD = estimatedRevenueUSD - totalCostUSD;

  const viabilityScore = Math.min(
    100,
    Math.max(
      0,
      60 +
        (source.surplusDeficitGW > 0 ? 20 : -20) +
        (dest.surplusDeficitGW < 0 ? 15 : -10) +
        (distanceKm < 1000 ? 10 : distanceKm < 2000 ? 5 : -5) +
        Math.random() * 10
    )
  );

  const recommendation = buildRecommendation(source, dest, viabilityScore, netProfitUSD);
  const risks = buildRisks(source, dest, distanceKm, energyType);

  return {
    id: `${source.code}-${dest.code}-${Date.now()}`,
    sourceCode: source.code,
    sourceName: source.name,
    destCode: dest.code,
    destName: dest.name,
    energyType,
    volumeMW,
    distanceKm: Math.round(distanceKm),
    baseCostUSD: Math.round(baseCostUSD),
    transmissionLossUSD: Math.round(transmissionLossUSD),
    tariffUSD: Math.round(tariffUSD),
    totalCostUSD: Math.round(totalCostUSD),
    costPerMWhUSD: Math.round(costPerMWh * 100) / 100,
    estimatedRevenueUSD: Math.round(estimatedRevenueUSD),
    netProfitUSD: Math.round(netProfitUSD),
    viabilityScore: Math.round(viabilityScore),
    recommendation,
    risks,
    simulatedAt: new Date().toISOString(),
  };
}

function getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function buildRecommendation(
  source: CountryEnergy,
  dest: CountryEnergy,
  viabilityScore: number,
  netProfit: number
): string {
  if (viabilityScore >= 75) {
    return `High-viability corridor. ${source.name} surplus of ${source.surplusDeficitGW.toFixed(1)}GW presents strong export opportunity to ${dest.name}. Estimated net profit ${netProfit > 0 ? "positive" : "negative"} over 12-month window. Recommend immediate feasibility engagement with transmission operators.`;
  }
  if (viabilityScore >= 55) {
    return `Moderate opportunity. Grid access disparity and transmission distance present manageable risks. Consider phased implementation starting with ${Math.round(250)}MW pilot capacity to validate corridor performance before scaling.`;
  }
  return `Low viability under current conditions. ${dest.name} grid infrastructure constraints and ${source.name} generation uncertainty reduce confidence. Monitor for 90-day reassessment window.`;
}

function buildRisks(
  source: CountryEnergy,
  dest: CountryEnergy,
  distanceKm: number,
  energyType: EnergyType
): string[] {
  const risks: string[] = [];
  if (distanceKm > 1500) risks.push(`Long transmission distance (${Math.round(distanceKm)}km) increases losses`);
  if (source.transmissionLossPercent > 20) risks.push(`${source.name} grid has high baseline losses (${source.transmissionLossPercent}%)`);
  if (dest.gridAccessPercent < 50) risks.push(`${dest.name} distribution infrastructure may limit absorption`);
  if (energyType === "solar") risks.push("Intermittency risk — requires storage buffer or backup capacity");
  if (energyType === "hydro") risks.push("Seasonal variability — output may drop 30-40% in dry season");
  if (source.trend === "declining") risks.push(`${source.name} generation trend declining — surplus may shrink`);
  if (risks.length === 0) risks.push("No critical risks identified under current scenario");
  return risks;
}

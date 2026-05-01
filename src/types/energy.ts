export type AfricanRegion = "ECOWAS" | "SADC" | "EAC" | "AMU" | "ECCAS" | "CEN-SAD";

export type EnergyStatus = "surplus" | "deficit" | "moderate";
export type EnergyTrend = "improving" | "stable" | "declining";
export type MapLayer = "energy" | "solar" | "grid" | "demand";

export interface FuelMix {
  gasPercent: number;
  hydroPercent: number;
  solarPercent: number;
  windPercent: number;
  coalPercent: number;
  otherPercent: number;
}

export interface CountryEnergy {
  code: string;
  name: string;
  region: AfricanRegion;
  capital: string;
  lat: number;
  lng: number;
  population: number;
  gdpBillionUSD: number;
  installedCapacityGW: number;
  peakDemandGW: number;
  surplusDeficitGW: number;
  gridAccessPercent: number;
  renewablePercent: number;
  fuelMix: FuelMix;
  co2IntensityGPerKWh: number;
  electricityTariffUSDPerKWh: number;
  transmissionLossPercent: number;
  status: EnergyStatus;
  trend: EnergyTrend;
}

export interface RegionSummary {
  region: AfricanRegion;
  totalCapacityGW: number;
  totalDemandGW: number;
  surplusDeficitGW: number;
  countryCount: number;
  deficitCountries: number;
  surplusCountries: number;
}

export interface TimeseriesPoint {
  month: string;
  generationGW: number;
  demandGW: number;
  renewablesGW: number;
  priceUSDPerMWh: number;
  isForecast?: boolean;
}

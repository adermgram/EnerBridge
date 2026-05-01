import type { TradeRoute } from "@/types/trade";

export const TRADE_ROUTES: TradeRoute[] = [
  { id: "GH-CI-01", sourceCode: "GH", destinationCode: "CI", capacityMW: 400, currentFlowMW: 280, utilizationPercent: 70, distanceKm: 320, tariffUSDPerMWh: 11.5, status: "active", type: "hvac", operator: "WAPP" },
  { id: "CI-SN-01", sourceCode: "CI", destinationCode: "SN", capacityMW: 250, currentFlowMW: 180, utilizationPercent: 72, distanceKm: 850, tariffUSDPerMWh: 13.2, status: "active", type: "hvac", operator: "WAPP" },
  { id: "GH-NG-01", sourceCode: "GH", destinationCode: "NG", capacityMW: 620, currentFlowMW: 350, utilizationPercent: 56, distanceKm: 640, tariffUSDPerMWh: 12.5, status: "active", type: "hvac", operator: "WAPP" },
  { id: "ZA-ZM-01", sourceCode: "ZA", destinationCode: "ZM", capacityMW: 800, currentFlowMW: 320, utilizationPercent: 40, distanceKm: 1620, tariffUSDPerMWh: 14.0, status: "active", type: "hvdc", operator: "SAPP" },
  { id: "ZM-ZW-01", sourceCode: "ZM", destinationCode: "ZW", capacityMW: 500, currentFlowMW: 480, utilizationPercent: 96, distanceKm: 290, tariffUSDPerMWh: 10.8, status: "active", type: "hvac", operator: "SAPP" },
  { id: "MZ-ZA-01", sourceCode: "MZ", destinationCode: "ZA", capacityMW: 1400, currentFlowMW: 900, utilizationPercent: 64, distanceKm: 420, tariffUSDPerMWh: 9.5, status: "active", type: "hvdc", operator: "SAPP" },
  { id: "ET-KE-01", sourceCode: "ET", destinationCode: "KE", capacityMW: 2000, currentFlowMW: 400, utilizationPercent: 20, distanceKm: 1080, tariffUSDPerMWh: 12.0, status: "active", type: "hvdc", operator: "EAPP" },
  { id: "KE-TZ-01", sourceCode: "KE", destinationCode: "TZ", capacityMW: 400, currentFlowMW: 210, utilizationPercent: 52, distanceKm: 580, tariffUSDPerMWh: 13.5, status: "active", type: "hvac", operator: "EAPP" },
  { id: "DZ-MA-01", sourceCode: "DZ", destinationCode: "MA", capacityMW: 1400, currentFlowMW: 850, utilizationPercent: 61, distanceKm: 1200, tariffUSDPerMWh: 8.9, status: "active", type: "hvac", operator: "COMELEC" },
  { id: "EG-LY-01", sourceCode: "EG", destinationCode: "LY", capacityMW: 600, currentFlowMW: 180, utilizationPercent: 30, distanceKm: 850, tariffUSDPerMWh: 9.2, status: "active", type: "hvac", operator: "COMELEC" },
  { id: "UG-RW-01", sourceCode: "UG", destinationCode: "RW", capacityMW: 120, currentFlowMW: 80, utilizationPercent: 67, distanceKm: 360, tariffUSDPerMWh: 14.5, status: "active", type: "hvac", operator: "EAPP" },
  { id: "AO-ZM-01", sourceCode: "AO", destinationCode: "ZM", capacityMW: 150, currentFlowMW: 60, utilizationPercent: 40, distanceKm: 920, tariffUSDPerMWh: 15.0, status: "active", type: "hvac", operator: "SAPP" },
  { id: "ET-SD-01", sourceCode: "ET", destinationCode: "SD", capacityMW: 400, currentFlowMW: 0, utilizationPercent: 0, distanceKm: 1200, tariffUSDPerMWh: 13.0, status: "proposed", type: "proposed", operator: "EAPP" },
  { id: "NG-NE-01", sourceCode: "NG", destinationCode: "CM", capacityMW: 300, currentFlowMW: 0, utilizationPercent: 0, distanceKm: 780, tariffUSDPerMWh: 14.0, status: "proposed", type: "proposed", operator: "ECCAS" },
];

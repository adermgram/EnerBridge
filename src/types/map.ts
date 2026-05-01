import type { MapLayer } from "./energy";

export type { MapLayer };

export interface CountryMarker {
  code: string;
  name: string;
  lat: number;
  lng: number;
  surplusDeficitGW: number;
  status: "surplus" | "deficit" | "moderate";
}

export interface MapFilter {
  activeLayer: MapLayer;
  showTradeRoutes: boolean;
  selectedRegion: string | null;
}

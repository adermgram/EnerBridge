"use client";
import { useEffect, useRef } from "react";
import type { CountryEnergy } from "@/types/energy";
import { COUNTRIES } from "@/data/mock/countries";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";

interface AfricaMapProps {
  interactive?: boolean;
  onCountryClick?: (code: string) => void;
  highlightCodes?: string[];
  showTradeArc?: { sourceCode: string; destCode: string } | null;
  className?: string;
}

function getMarkerColor(country: CountryEnergy): string {
  if (country.status === "surplus") return "#22C55E";
  if (country.status === "deficit") return "#EF4444";
  return "#F59E0B";
}

function getMarkerGlow(country: CountryEnergy): string {
  if (country.status === "surplus") return "rgba(34,197,94,0.4)";
  if (country.status === "deficit") return "rgba(239,68,68,0.4)";
  return "rgba(245,158,11,0.4)";
}

export function AfricaMap({ interactive = true, onCountryClick, highlightCodes, showTradeArc, className }: AfricaMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<unknown>(null);
  const markersRef = useRef<unknown[]>([]);
  const arcRef = useRef<unknown>(null);
  const { selectedCountryCode, setSelectedCountry } = useStore();

  useEffect(() => {
    if (typeof window === "undefined" || leafletMap.current) return;

    import("leaflet").then((L) => {
      import("leaflet/dist/leaflet.css");

      if (!mapRef.current || leafletMap.current) return;

      const map = L.map(mapRef.current, {
        center: [0, 20],
        zoom: 3.5,
        zoomControl: false,
        scrollWheelZoom: interactive,
        dragging: interactive,
        doubleClickZoom: interactive,
        attributionControl: true,
        minZoom: 2.5,
        maxZoom: 8,
      });

      // Dark CartoDB tiles
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png",
        {
          attribution: "© OpenStreetMap contributors © CARTO",
          subdomains: "abcd",
          maxZoom: 19,
        }
      ).addTo(map);

      // Country label layer (lighter)
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png",
        {
          attribution: "",
          subdomains: "abcd",
          maxZoom: 19,
          opacity: 0.6,
        }
      ).addTo(map);

      leafletMap.current = map;

      // Add country markers
      COUNTRIES.forEach((country) => {
        const color = getMarkerColor(country);
        const glow = getMarkerGlow(country);
        const delta = country.surplusDeficitGW;
        const sign = delta >= 0 ? "+" : "";
        const label = `${sign}${Math.abs(delta).toFixed(2)}`;

        const icon = L.divIcon({
          className: "",
          html: `
            <div style="
              width: 44px;
              height: 44px;
              position: relative;
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <div style="
                position: absolute;
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: ${glow};
                animation: pulse 2.5s ease-in-out infinite;
              "></div>
              <div style="
                width: 34px;
                height: 34px;
                border-radius: 50%;
                background: rgba(8,14,28,0.9);
                border: 2px solid ${color};
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                z-index: 1;
                box-shadow: 0 0 12px ${glow};
              ">
                <span style="
                  color: ${color};
                  font-size: 9px;
                  font-weight: 700;
                  font-family: system-ui, sans-serif;
                  text-align: center;
                  line-height: 1.1;
                ">${label}</span>
              </div>
            </div>
          `,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
        });

        const marker = L.marker([country.lat, country.lng], { icon });

        marker.bindTooltip(
          `<div style="background:#162033;border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:6px 10px;color:#F9FAFB;font-family:system-ui,sans-serif;font-size:12px;white-space:nowrap">
            <strong>${country.name}</strong>
            <div style="color:${getMarkerColor(country)};font-size:11px;font-weight:600">${country.surplusDeficitGW >= 0 ? "+" : ""}${country.surplusDeficitGW.toFixed(2)} GW</div>
            <div style="color:#64748B;font-size:10px">${country.installedCapacityGW.toFixed(1)} GW capacity · ${country.gridAccessPercent}% grid access</div>
          </div>`,
          { className: "leaflet-dark-tooltip", offset: [0, -22], permanent: false, direction: "top", opacity: 1 }
        );

        if (interactive) {
          marker.on("click", () => {
            setSelectedCountry(country.code);
            onCountryClick?.(country.code);
          });
        }

        marker.addTo(map);
        (markersRef.current as unknown[]).push(marker);
      });

      // Pulse animation CSS
      const style = document.createElement("style");
      style.textContent = `
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.3); opacity: 0.2; }
        }
      `;
      document.head.appendChild(style);
    });

    return () => {
      if (leafletMap.current) {
        (leafletMap.current as { remove: () => void }).remove();
        leafletMap.current = null;
      }
    };
  }, []);

  // Draw trade arc when showTradeArc changes
  useEffect(() => {
    if (!leafletMap.current || !showTradeArc) return;
    import("leaflet").then((L) => {
      if (arcRef.current) {
        (arcRef.current as { remove: () => void }).remove();
        arcRef.current = null;
      }
      const source = COUNTRIES.find((c) => c.code === showTradeArc.sourceCode);
      const dest = COUNTRIES.find((c) => c.code === showTradeArc.destCode);
      if (!source || !dest || !leafletMap.current) return;

      const polyline = L.polyline(
        [[source.lat, source.lng], [dest.lat, dest.lng]],
        {
          color: "#1B6CA8",
          weight: 2.5,
          opacity: 0.8,
          dashArray: "8 6",
        }
      );
      polyline.addTo(leafletMap.current as Parameters<typeof polyline.addTo>[0]);
      arcRef.current = polyline;

      // Fly to show both countries
      const bounds = L.latLngBounds(
        [source.lat, source.lng],
        [dest.lat, dest.lng]
      );
      (leafletMap.current as { fitBounds: (b: unknown, o: unknown) => void })
        .fitBounds(bounds, { padding: [80, 80] });
    });
  }, [showTradeArc]);

  return (
    <div
      ref={mapRef}
      className={cn("w-full h-full", className)}
      style={{ background: "#080E1C" }}
    />
  );
}

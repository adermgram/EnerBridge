"use client";
import { useQuery } from "@tanstack/react-query";
import { COUNTRIES, getSurplusCountries, getDeficitCountries, getTotalCapacityGW, getAvgGridAccess } from "@/data/mock/countries";
import { TRADE_ROUTES } from "@/data/mock/trade-routes";

export function useCountries() {
  return useQuery({
    queryKey: ["countries"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 600));
      return COUNTRIES;
    },
    initialData: COUNTRIES,
    staleTime: Infinity,
  });
}

export function useCountryByCode(code: string | null) {
  const { data: countries } = useCountries();
  return countries?.find((c) => c.code === code) ?? null;
}

export function useContinentalStats() {
  return useQuery({
    queryKey: ["continental-stats"],
    queryFn: async () => ({
      totalCapacityGW: getTotalCapacityGW(),
      avgGridAccess: getAvgGridAccess(),
      surplusCount: getSurplusCountries().length,
      deficitCount: getDeficitCountries().length,
      activeTradeRoutes: TRADE_ROUTES.filter((r) => r.status === "active").length,
    }),
    staleTime: Infinity,
    initialData: {
      totalCapacityGW: getTotalCapacityGW(),
      avgGridAccess: getAvgGridAccess(),
      surplusCount: getSurplusCountries().length,
      deficitCount: getDeficitCountries().length,
      activeTradeRoutes: TRADE_ROUTES.filter((r) => r.status === "active").length,
    },
  });
}

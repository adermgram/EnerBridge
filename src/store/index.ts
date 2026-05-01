import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import type { CountryEnergy, MapLayer } from "@/types/energy";
import type { AIInsight } from "@/types/ai";
import type { EnergyType, TradeSimulationResult, TradeStep } from "@/types/trade";

interface AppSlice {
  aiPanelOpen: boolean;
  analyticsStripExpanded: boolean;
  activeSidebarIcon: string;
  setAIPanelOpen: (v: boolean) => void;
  toggleAIPanel: () => void;
  setAnalyticsStripExpanded: (v: boolean) => void;
  setActiveSidebarIcon: (icon: string) => void;
}

interface EnergySlice {
  selectedCountryCode: string | null;
  activeMapLayer: MapLayer;
  setSelectedCountry: (code: string | null) => void;
  setActiveMapLayer: (layer: MapLayer) => void;
}

interface TradeSlice {
  step: TradeStep;
  sourceCode: string | null;
  destCode: string | null;
  energyType: EnergyType;
  volumeMW: number;
  simulationResult: TradeSimulationResult | null;
  isSimulating: boolean;
  routeHistory: TradeSimulationResult[];
  setStep: (s: TradeStep) => void;
  setSource: (code: string | null) => void;
  setDest: (code: string | null) => void;
  setEnergyType: (t: EnergyType) => void;
  setVolumeMW: (v: number) => void;
  setSimulationResult: (r: TradeSimulationResult | null) => void;
  setIsSimulating: (v: boolean) => void;
  addToHistory: (r: TradeSimulationResult) => void;
  resetSimulator: () => void;
}

interface InsightsSlice {
  insights: AIInsight[];
  isGenerating: boolean;
  lastFetchedAt: string | null;
  setInsights: (insights: AIInsight[]) => void;
  setGenerating: (v: boolean) => void;
  setLastFetchedAt: (t: string) => void;
}

type StoreState = AppSlice & EnergySlice & TradeSlice & InsightsSlice;

export const useStore = create<StoreState>()(
  immer(
    persist(
      (set) => ({
        // App slice
        aiPanelOpen: true,
        analyticsStripExpanded: false,
        activeSidebarIcon: "map",
        setAIPanelOpen: (v) => set((s) => { s.aiPanelOpen = v; }),
        toggleAIPanel: () => set((s) => { s.aiPanelOpen = !s.aiPanelOpen; }),
        setAnalyticsStripExpanded: (v) => set((s) => { s.analyticsStripExpanded = v; }),
        setActiveSidebarIcon: (icon) => set((s) => { s.activeSidebarIcon = icon; }),

        // Energy slice
        selectedCountryCode: null,
        activeMapLayer: "energy",
        setSelectedCountry: (code) => set((s) => { s.selectedCountryCode = code; }),
        setActiveMapLayer: (layer) => set((s) => { s.activeMapLayer = layer; }),

        // Trade slice
        step: 1,
        sourceCode: null,
        destCode: null,
        energyType: "mixed",
        volumeMW: 500,
        simulationResult: null,
        isSimulating: false,
        routeHistory: [],
        setStep: (s_) => set((s) => { s.step = s_; }),
        setSource: (code) => set((s) => { s.sourceCode = code; }),
        setDest: (code) => set((s) => { s.destCode = code; }),
        setEnergyType: (t) => set((s) => { s.energyType = t; }),
        setVolumeMW: (v) => set((s) => { s.volumeMW = v; }),
        setSimulationResult: (r) => set((s) => { s.simulationResult = r; }),
        setIsSimulating: (v) => set((s) => { s.isSimulating = v; }),
        addToHistory: (r) => set((s) => {
          s.routeHistory = [r, ...s.routeHistory].slice(0, 20);
        }),
        resetSimulator: () => set((s) => {
          s.step = 1;
          s.sourceCode = null;
          s.destCode = null;
          s.energyType = "mixed";
          s.volumeMW = 500;
          s.simulationResult = null;
        }),

        // Insights slice
        insights: [],
        isGenerating: false,
        lastFetchedAt: null,
        setInsights: (insights) => set((s) => { s.insights = insights; }),
        setGenerating: (v) => set((s) => { s.isGenerating = v; }),
        setLastFetchedAt: (t) => set((s) => { s.lastFetchedAt = t; }),
      }),
      {
        name: "enerbridge-v1",
        partialize: (state) => ({
          routeHistory: state.routeHistory,
          insights: state.insights.slice(0, 10),
        }),
      }
    )
  )
);

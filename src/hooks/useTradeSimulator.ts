"use client";
import { useStore } from "@/store";
import { getCountryByCode } from "@/data/mock/countries";
import { computeTradeSimulation } from "@/lib/calculations";
import toast from "react-hot-toast";

export function useTradeSimulator() {
  const {
    step, sourceCode, destCode, energyType, volumeMW, simulationResult, isSimulating,
    setStep, setSource, setDest, setEnergyType, setVolumeMW,
    setSimulationResult, setIsSimulating, addToHistory, resetSimulator,
  } = useStore();

  async function runSimulation() {
    if (!sourceCode || !destCode) return;
    const source = getCountryByCode(sourceCode);
    const dest = getCountryByCode(destCode);
    if (!source || !dest) return;

    setIsSimulating(true);
    toast.loading("Running AI simulation...", { id: "sim" });

    await new Promise((r) => setTimeout(r, 1200));

    const result = computeTradeSimulation(source, dest, volumeMW, energyType);
    setSimulationResult(result);
    addToHistory(result);
    setStep(3);
    setIsSimulating(false);
    toast.success("Simulation complete", { id: "sim" });
  }

  function handleSourceSelect(code: string) {
    setSource(code);
  }

  function handleDestSelect(code: string) {
    setDest(code);
  }

  function goToStep(s: 1 | 2 | 3) {
    setStep(s);
  }

  return {
    step, sourceCode, destCode, energyType, volumeMW, simulationResult, isSimulating,
    setEnergyType, setVolumeMW,
    handleSourceSelect, handleDestSelect, goToStep,
    runSimulation, resetSimulator,
    canGoToStep2: !!sourceCode,
    canSimulate: !!sourceCode && !!destCode && sourceCode !== destCode,
  };
}

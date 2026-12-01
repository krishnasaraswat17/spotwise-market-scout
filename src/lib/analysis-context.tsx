import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { analyseLocation } from "./analysis.functions";
import type { AnalysisParams, AnalysisResult } from "./types";

export const DEFAULT_PARAMS: AnalysisParams = { location: "Malviya Nagar, Jaipur", category: "cafe", radius: 2 };

interface Ctx {
  params: AnalysisParams;
  setParams: (p: AnalysisParams) => void;
  result: AnalysisResult | null;
  loading: boolean;
  error: string | null;
  run: (p?: AnalysisParams) => Promise<void>;
  reset: () => void;
}

const AnalysisContext = createContext<Ctx | null>(null);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const analyse = useServerFn(analyseLocation);
  const [params, setParams] = useState<AnalysisParams>(DEFAULT_PARAMS);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (p?: AnalysisParams) => {
      const next = p ?? params;
      setParams(next);
      if (next.location.trim().length < 2) {
        setError("Enter a location to analyse.");
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const res = await analyse({ data: next });
        if (res.ok) setResult(res.result);
        else {
          setResult(null);
          setError(res.error);
        }
      } catch {
        setError("Something went wrong while analysing this location. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [analyse, params],
  );

  const reset = useCallback(() => {
    setParams(DEFAULT_PARAMS);
    setResult(null);
    setError(null);
  }, []);

  return (
    <AnalysisContext.Provider value={{ params, setParams, result, loading, error, run, reset }}>
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const ctx = useContext(AnalysisContext);
  if (!ctx) throw new Error("useAnalysis must be used inside AnalysisProvider");
  return ctx;
}

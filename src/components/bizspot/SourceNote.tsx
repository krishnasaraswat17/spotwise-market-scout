import type { AnalysisResult } from "@/lib/types";
import { DemoBadge } from "./ui";

export function SourceNote({ result }: { result: AnalysisResult }) {
  return result.source === "demo" ? (
    <DemoBadge>Demo records · not real businesses</DemoBadge>
  ) : (
    <span className="inline-flex rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
      Live data · Google Places
    </span>
  );
}

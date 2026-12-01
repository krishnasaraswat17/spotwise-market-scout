import { createFileRoute } from "@tanstack/react-router";
import { AppTabs } from "@/components/bizspot/SiteHeader";
import { SearchPanel } from "@/components/bizspot/SearchPanel";
import { CompetitorMap, MapLegend } from "@/components/bizspot/CompetitorMap";
import { CompetitorCard } from "@/components/bizspot/CompetitorCard";
import { SourceNote } from "@/components/bizspot/SourceNote";
import { DensityMeter, EmptyState, LevelPill, PageHeading, Panel } from "@/components/bizspot/ui";
import { useAnalysis } from "@/lib/analysis-context";
import { categoryLabel } from "@/lib/categories";

export const Route = createFileRoute("/explore")({
  head: () => ({ meta: [
    { title: "Explore Locations — BizSpot" },
    { name: "description", content: "Analyse competitors around any Jaipur area by category and radius." },
    { property: "og:title", content: "Explore Locations — BizSpot" },
    { property: "og:description", content: "Analyse competitors by category and radius." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Explore,
});

function Explore() {
  const { result, error, loading } = useAnalysis();
  return (
    <>
      <AppTabs />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <PageHeading eyebrow="Location analysis" title="Explore locations" />
        <Panel className="p-5"><SearchPanel /></Panel>
        <div className="mt-6">
          {error && <EmptyState title="We couldn't analyse that location" body={error} />}
          {!error && !result && !loading && (
            <EmptyState title="Start with an area" body="Try Malviya Nagar, Vaishali Nagar or Mansarovar in Jaipur, choose a category and radius, then press Analyse Location." />
          )}
          {loading && !result && <Panel className="h-64 animate-pulse" />}
          {result && !error && (
            <div className={`space-y-6 ${loading ? "opacity-60" : ""}`}>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-bold">{result.locationLabel}</h2>
                <span className="text-sm text-muted-foreground">{categoryLabel(result.params.category)} · {result.params.radius} km</span>
                <SourceNote result={result} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Panel className="p-5"><p className="text-xs text-muted-foreground">Competitors</p><p className="mt-1 text-3xl font-bold">{result.count}</p></Panel>
                <Panel className="p-5"><p className="text-xs text-muted-foreground">Average rating</p><p className="mt-1 text-3xl font-bold">{result.avgRating?.toFixed(1) ?? "—"}</p></Panel>
                <Panel className="p-5"><p className="text-xs text-muted-foreground">Competition level</p><div className="mt-2"><LevelPill level={result.level} /></div></Panel>
                <Panel className="p-5"><DensityMeter level={result.level} density={result.densityPerKm2} /></Panel>
              </div>
              <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                <Panel className="space-y-3 p-4"><CompetitorMap result={result} /><MapLegend result={result} /></Panel>
                <div className="max-h-[540px] space-y-3 overflow-y-auto pr-1">
                  {result.competitors.length === 0
                    ? <EmptyState title="No competitors found" body="Try a larger radius or another category." />
                    : result.competitors.map((c) => <CompetitorCard key={c.id} c={c} />)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

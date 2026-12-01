import { Loader2, MapPin, RotateCcw, Search } from "lucide-react";
import type { FormEvent } from "react";
import { CATEGORIES, RADII } from "@/lib/categories";
import { useAnalysis } from "@/lib/analysis-context";
import type { CategoryFilter, RadiusKm } from "@/lib/types";
import { DEMO } from "@/data/jaipur";
import { selectCls } from "./ui";

export function SearchPanel() {
  const { params, setParams, run, reset, loading } = useAnalysis();
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void run();
  };
  return (
    <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-[2fr_1.2fr_0.9fr_auto_auto] md:items-end">
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">Location</span>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            list="bizspot-areas"
            value={params.location}
            onChange={(e) => setParams({ ...params, location: e.target.value })}
            placeholder="e.g. Malviya Nagar, Jaipur"
            className={`${selectCls} pl-9`}
            aria-label="Location"
          />
          <datalist id="bizspot-areas">
            {Object.values(DEMO.areas).map((a) => (
              <option key={a.name} value={`${a.name}, ${a.city}`} />
            ))}
          </datalist>
        </div>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">Business category</span>
        <select
          aria-label="Business category"
          className={selectCls}
          value={params.category}
          onChange={(e) => setParams({ ...params, category: e.target.value as CategoryFilter })}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
          <option value="all">All categories</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">Search radius</span>
        <select
          aria-label="Search radius"
          className={selectCls}
          value={params.radius}
          onChange={(e) => setParams({ ...params, radius: Number(e.target.value) as RadiusKm })}
        >
          {RADII.map((r) => (
            <option key={r} value={r}>{r} km</option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground transition hover:bg-accent/90 disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
        Analyse Location
      </button>
      <button
        type="button"
        onClick={reset}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted"
      >
        <RotateCcw className="h-4 w-4" /> Reset
      </button>
    </form>
  );
}

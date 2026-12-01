import { MapPin, Navigation } from "lucide-react";
import { categoryColor, categoryLabel } from "@/lib/categories";
import type { Competitor } from "@/lib/types";
import { Rating } from "./ui";

export function CompetitorCard({ c }: { c: Competitor }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-card transition hover:-translate-y-0.5 hover:border-accent/40">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{c.name}</h3>
          <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full" style={{ background: categoryColor(c.category) }} />
            {categoryLabel(c.category)}
          </span>
        </div>
        <div className="shrink-0"><Rating value={c.rating} count={c.ratingCount} /></div>
      </div>
      <p className="mt-3 flex items-start gap-1.5 text-sm text-muted-foreground">
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {c.address}
      </p>
      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium">
        <Navigation className="h-3.5 w-3.5 text-accent" /> {c.distanceKm} km from selected location
      </p>
    </article>
  );
}

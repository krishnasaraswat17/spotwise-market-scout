import { Link } from "@tanstack/react-router";
import { FlaskConical, MapPinOff, Star } from "lucide-react";
import type { ReactNode } from "react";
import type { CompetitionLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DemoBadge({ children = "Illustrative demo data" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
      <FlaskConical className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border border-border bg-card shadow-card", className)}>{children}</div>;
}

export function Rating({ value, count }: { value: number | null; count?: number | null }) {
  if (value === null) return <span className="text-sm text-muted-foreground">No rating yet</span>;
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold">
      <Star className="h-4 w-4 fill-warning text-warning" />
      {value.toFixed(1)}
      {count != null && <span className="font-normal text-muted-foreground">({count.toLocaleString("en-IN")})</span>}
    </span>
  );
}

const LEVEL_STYLE: Record<CompetitionLevel, string> = {
  Low: "bg-success/12 text-success border-success/30",
  Medium: "bg-warning/15 text-foreground border-warning/40",
  High: "bg-destructive/10 text-destructive border-destructive/30",
};

export function LevelPill({ level }: { level: CompetitionLevel }) {
  return (
    <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold", LEVEL_STYLE[level])}>
      {level} competition
    </span>
  );
}

export function DensityMeter({ level, density }: { level: CompetitionLevel; density: number }) {
  const pct = Math.min(100, Math.round((density / 2) * 100));
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Competition density</span>
        <span>{density} per km²</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="meter" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${level} competition density`}>
        <div
          className={cn("h-full rounded-full transition-all", level === "High" ? "bg-destructive" : level === "Medium" ? "bg-warning" : "bg-success")}
          style={{ width: `${Math.max(pct, 4)}%` }}
        />
      </div>
    </div>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <Panel className="flex flex-col items-center px-6 py-14 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <MapPinOff className="h-5 w-5 text-muted-foreground" />
      </span>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </Panel>
  );
}

export function NoAnalysis() {
  return (
    <EmptyState
      title="No location analysed yet"
      body="Pick an area and business category on the Explore page, then come back here to see the details."
      action={
        <Link to="/explore" className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          Analyse a location
        </Link>
      }
    />
  );
}

export function PageHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h1>
      </div>
      {children}
    </div>
  );
}

export const selectCls =
  "h-11 w-full rounded-lg border border-input bg-card px-3 text-sm outline-hidden transition focus-visible:ring-3 focus-visible:ring-ring/40";

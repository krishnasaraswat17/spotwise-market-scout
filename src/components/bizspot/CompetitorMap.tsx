import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES, categoryColor, categoryLabel } from "@/lib/categories";
import type { AnalysisResult, Competitor } from "@/lib/types";
import { Rating } from "./ui";

const BROWSER_KEY = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"] as string | undefined;
const TRACKING = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"] as string | undefined;

export function CompetitorMap({ result, height = 460 }: { result: AnalysisResult; height?: number }) {
  return BROWSER_KEY ? (
    <GoogleCompetitorMap result={result} height={height} />
  ) : (
    <DemoMap result={result} height={height} />
  );
}

export function MapLegend({ result }: { result: AnalysisResult }) {
  const present = new Set(result.competitors.map((c) => c.category));
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <span className="h-3 w-3 rounded-full border-2 border-card bg-primary ring-2 ring-primary/30" /> Selected location
      </span>
      {CATEGORIES.filter((c) => present.has(c.id)).map((c) => (
        <span key={c.id} className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rotate-45 rounded-sm" style={{ background: c.color }} /> {c.label}
        </span>
      ))}
    </div>
  );
}

/** Self-drawn illustrative map used when no Google Maps key is configured. */
function DemoMap({ result, height }: { result: AnalysisResult; height: number }) {
  const [selected, setSelected] = useState<Competitor | null>(null);
  useEffect(() => setSelected(null), [result]);
  const size = 600;
  const r = result.params.radius;
  const kmPerUnit = (r * 2.3) / size;
  const project = (lat: number, lng: number) => {
    const dy = (lat - result.center.lat) * 111;
    const dx = (lng - result.center.lng) * 111 * Math.cos((result.center.lat * Math.PI) / 180);
    return { x: size / 2 + dx / kmPerUnit, y: size / 2 - dy / kmPerUnit };
  };
  const roads = useMemo(
    () => [
      "M0 180 C 160 160, 300 230, 600 190",
      "M0 420 C 200 400, 380 450, 600 410",
      "M150 0 C 170 200, 120 380, 170 600",
      "M430 0 C 400 180, 470 400, 440 600",
      "M0 0 L 600 600",
    ],
    [],
  );
  const radiusPx = r / kmPerUnit;
  const sel = selected ? project(selected.lat, selected.lng) : null;

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-map-bg" style={{ height }}>
      <svg viewBox={`0 0 ${size} ${size}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Demo map of competitors">
        <rect width={size} height={size} className="fill-map-bg" />
        {roads.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="var(--map-road)" strokeWidth={i === 4 ? 7 : 12} strokeLinecap="round" />
        ))}
        <rect x="360" y="60" width="90" height="60" rx="10" fill="var(--success)" opacity="0.12" />
        <rect x="70" y="460" width="110" height="70" rx="12" fill="var(--success)" opacity="0.12" />
        <circle cx={size / 2} cy={size / 2} r={radiusPx} fill="var(--primary)" fillOpacity="0.06" stroke="var(--primary)" strokeDasharray="6 6" strokeOpacity="0.5" />
        {result.competitors.map((c) => {
          const p = project(c.lat, c.lng);
          const active = selected?.id === c.id;
          return (
            <g
              key={c.id}
              transform={`translate(${p.x} ${p.y})`}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`${c.name}, ${categoryLabel(c.category)}`}
              onClick={() => setSelected(c)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSelected(c)}
            >
              <rect x={-8} y={-8} width={16} height={16} rx={3} transform="rotate(45)" fill={categoryColor(c.category)} stroke="var(--card)" strokeWidth={active ? 4 : 2.5} />
              {active && <circle r={16} fill="none" stroke={categoryColor(c.category)} strokeWidth={2} />}
            </g>
          );
        })}
        <circle cx={size / 2} cy={size / 2} r={13} fill="var(--primary)" fillOpacity="0.2" />
        <circle cx={size / 2} cy={size / 2} r={7} fill="var(--primary)" stroke="var(--card)" strokeWidth={3} />
      </svg>
      <span className="absolute left-3 top-3 rounded-md bg-card/90 px-2 py-1 text-[11px] font-semibold text-muted-foreground shadow-card">
        Demo map · positions illustrative · {r} km radius
      </span>
      {selected && sel && (
        <div className="absolute bottom-3 left-3 right-3 animate-rise rounded-xl border border-border bg-card p-4 shadow-card sm:left-auto sm:w-72">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <div className="min-w-0">
              <p className="truncate font-semibold">{selected.name}</p>
              <p className="text-xs text-muted-foreground">{categoryLabel(selected.category)} · {selected.distanceKm} km away</p>
            </div>
            <button type="button" aria-label="Close details" onClick={() => setSelected(null)} className="shrink-0 rounded p-1 hover:bg-muted">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2"><Rating value={selected.rating} count={selected.ratingCount} /></div>
          <p className="mt-1 text-xs text-muted-foreground">{selected.address}</p>
        </div>
      )}
    </div>
  );
}

declare global {
  interface Window {
    __bizspotMapsReady?: () => void;
    google?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  }
}

let mapsPromise: Promise<void> | null = null;
function loadMaps(): Promise<void> {
  if (window.google?.maps?.Map) return Promise.resolve();
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise((resolve, reject) => {
    window.__bizspotMapsReady = () => resolve();
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${BROWSER_KEY}&loading=async&callback=__bizspotMapsReady&channel=${TRACKING ?? ""}&region=IN`;
    s.async = true;
    s.onerror = () => reject(new Error("Google Maps failed to load"));
    document.head.appendChild(s);
  });
  return mapsPromise;
}

function GoogleCompetitorMap({ result, height }: { result: AnalysisResult; height: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let markers: { setMap: (m: null) => void }[] = [];
    let cancelled = false;
    loadMaps()
      .then(() => {
        if (cancelled || !ref.current) return;
        const g = window.google;
        const map = new g.maps.Map(ref.current, { center: result.center, zoom: result.params.radius >= 5 ? 13 : 14, clickableIcons: false });
        const info = new g.maps.InfoWindow();
        markers.push(new g.maps.Marker({ map, position: result.center, title: "Selected location", zIndex: 999 }));
        markers.push(new g.maps.Circle({ map, center: result.center, radius: result.params.radius * 1000, strokeOpacity: 0.4, fillOpacity: 0.05 }));
        for (const c of result.competitors) {
          const m = new g.maps.Marker({
            map,
            position: { lat: c.lat, lng: c.lng },
            title: c.name,
            icon: { path: g.maps.SymbolPath.CIRCLE, scale: 8, fillColor: getComputedStyle(document.documentElement).getPropertyValue(categoryColor(c.category).slice(4, -1)), fillOpacity: 1, strokeColor: "white", strokeWeight: 2 },
          });
          m.addListener("click", () => {
            const el = document.createElement("div");
            const b = document.createElement("strong");
            b.textContent = c.name;
            const p = document.createElement("div");
            p.textContent = c.rating !== null ? `★ ${c.rating.toFixed(1)}${c.ratingCount ? ` (${c.ratingCount})` : ""}` : "No rating yet";
            el.append(b, p);
            info.setContent(el);
            info.open({ map, anchor: m });
          });
          markers.push(m);
        }
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      markers.forEach((m) => m.setMap(null));
      markers = [];
    };
  }, [result]);
  if (failed) return <DemoMap result={result} height={height} />;
  return <div ref={ref} className="w-full overflow-hidden rounded-xl border border-border" style={{ height }} />;
}

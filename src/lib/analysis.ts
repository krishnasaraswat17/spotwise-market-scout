import type {
  AnalysisParams,
  AnalysisResult,
  CategoryFilter,
  CompetitionLevel,
  Competitor,
  DemoDataset,
  RadiusKm,
} from "./types";

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Matches free text such as "Malviya Nagar, Jaipur" to a demo area id. */
export function findArea(data: DemoDataset, query: string): string | null {
  const q = query.toLowerCase().replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  if (!q) return null;
  for (const [id, area] of Object.entries(data.areas)) {
    const name = area.name.toLowerCase();
    if (q.includes(name) || name.includes(q) || q.replace(/ /g, "").includes(name.replace(/ /g, ""))) return id;
  }
  return null;
}

/** Competitors per km² → Low / Medium / High. */
export function competitionLevel(count: number, radius: number): { density: number; level: CompetitionLevel } {
  const density = count / (Math.PI * radius * radius);
  const level: CompetitionLevel = density >= 1.2 ? "High" : density >= 0.5 ? "Medium" : "Low";
  return { density: Math.round(density * 100) / 100, level };
}

export function averageRating(list: { rating: number | null }[]): number | null {
  const rated = list.filter((b) => b.rating !== null);
  if (rated.length === 0) return null;
  return Math.round((rated.reduce((s, b) => s + (b.rating ?? 0), 0) / rated.length) * 10) / 10;
}

export function summarise(
  params: AnalysisParams,
  center: { lat: number; lng: number },
  competitors: Competitor[],
  meta: Pick<AnalysisResult, "locationLabel" | "areaId" | "source"> & { notice?: string },
): AnalysisResult {
  const { density, level } = competitionLevel(competitors.length, params.radius);
  return {
    params,
    center,
    competitors,
    count: competitors.length,
    avgRating: averageRating(competitors),
    densityPerKm2: density,
    level,
    ...meta,
  };
}

export function analyseDemo(data: DemoDataset, params: AnalysisParams): AnalysisResult | null {
  const areaId = findArea(data, params.location);
  if (!areaId) return null;
  const area = data.areas[areaId]!;
  const center = { lat: area.lat, lng: area.lng };
  const competitors = data.businesses
    .filter((b) => params.category === "all" || b.category === params.category)
    .map((b) => ({ ...b, distanceKm: Math.round(distanceKm(center, b) * 100) / 100 }))
    .filter((b) => b.distanceKm <= params.radius)
    .sort((a, b) => a.distanceKm - b.distanceKm);
  return summarise(params, center, competitors, {
    locationLabel: `${area.name}, ${area.city}`,
    areaId,
    source: "demo",
  });
}

export interface AreaComparison {
  areaId: string;
  name: string;
  count: number;
  avgRating: number | null;
  level: CompetitionLevel;
  rentLow: number;
  rentHigh: number;
  rentMid: number;
  insight: string;
}

export function compareAreas(
  data: DemoDataset,
  areaIds: string[],
  category: CategoryFilter,
  radius: RadiusKm,
): AreaComparison[] {
  return areaIds.flatMap((id) => {
    const area = data.areas[id];
    if (!area) return [];
    const r = analyseDemo(data, { location: area.name, category, radius });
    if (!r) return [];
    return [
      {
        areaId: id,
        name: area.name,
        count: r.count,
        avgRating: r.avgRating,
        level: r.level,
        rentLow: area.rent.low,
        rentHigh: area.rent.high,
        rentMid: Math.round((area.rent.low + area.rent.high) / 2),
        insight: area.insight,
      },
    ];
  });
}

/** Illustrative monthly rent range for a unit size in sq ft. */
export function monthlyRent(rent: { low: number; high: number }, sqft: number) {
  return { low: rent.low * sqft, high: rent.high * sqft };
}

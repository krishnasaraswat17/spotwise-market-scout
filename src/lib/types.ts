export type CategoryId = "cafe" | "restaurant" | "grocery" | "gym" | "clothing";
export type CategoryFilter = CategoryId | "all";
export type AreaId = "malviya-nagar" | "vaishali-nagar" | "mansarovar";
export type RadiusKm = 1 | 2 | 5;
export type CompetitionLevel = "Low" | "Medium" | "High";

export interface Business {
  id: string;
  name: string;
  category: CategoryId;
  area: string;
  rating: number | null;
  ratingCount: number | null;
  address: string;
  lat: number;
  lng: number;
}

export interface Area {
  name: string;
  city: string;
  lat: number;
  lng: number;
  rent: { low: number; high: number };
  propertyType: string;
  footfall: string;
  insight: string;
}

export interface DemoDataset {
  meta: { label: string; lastUpdated: string };
  areas: Record<string, Area>;
  businesses: Business[];
}

export interface Competitor extends Business {
  distanceKm: number;
}

export interface AnalysisParams {
  location: string;
  category: CategoryFilter;
  radius: RadiusKm;
}

export interface AnalysisResult {
  params: AnalysisParams;
  locationLabel: string;
  areaId: string | null;
  center: { lat: number; lng: number };
  competitors: Competitor[];
  count: number;
  avgRating: number | null;
  densityPerKm2: number;
  level: CompetitionLevel;
  source: "demo" | "google";
  notice?: string;
}

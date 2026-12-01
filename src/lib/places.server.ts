import { CATEGORIES } from "./categories";
import { distanceKm, summarise } from "./analysis";
import type { AnalysisParams, AnalysisResult, Competitor } from "./types";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";

export function hasPlacesCredentials() {
  return Boolean(process.env["LOVABLE_API_KEY"] && process.env["GOOGLE_MAPS_API_KEY"]);
}

function headers() {
  return {
    Authorization: `Bearer ${process.env["LOVABLE_API_KEY"]}`,
    "X-Connection-Api-Key": process.env["GOOGLE_MAPS_API_KEY"] ?? "",
  };
}

interface PlaceDto {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  location?: { latitude?: number; longitude?: number };
  primaryType?: string;
  types?: string[];
}

/** Live analysis via Places API (New). Throws on provider failure so the caller can fall back. */
export async function analyseLive(params: AnalysisParams): Promise<AnalysisResult> {
  const geo = await fetch(
    `${GATEWAY_URL}/maps/api/geocode/json?address=${encodeURIComponent(params.location)}&region=in`,
    { headers: headers() },
  );
  if (!geo.ok) throw new Error(`Geocoding failed [${geo.status}]: ${await geo.text()}`);
  const g = (await geo.json()) as {
    results?: { formatted_address?: string; geometry?: { location?: { lat: number; lng: number } } }[];
  };
  const first = g.results?.[0];
  const loc = first?.geometry?.location;
  if (!first || !loc) throw new Error("Location not found");
  const center = { lat: loc.lat, lng: loc.lng };

  const cats = params.category === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === params.category);
  const res = await fetch(`${GATEWAY_URL}/places/v1/places:searchNearby`, {
    method: "POST",
    headers: {
      ...headers(),
      "Content-Type": "application/json",
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.location,places.primaryType,places.types",
    },
    body: JSON.stringify({
      includedTypes: cats.map((c) => c.placesType),
      maxResultCount: 20,
      locationRestriction: {
        circle: { center: { latitude: center.lat, longitude: center.lng }, radius: params.radius * 1000 },
      },
    }),
  });
  if (!res.ok) throw new Error(`Places search failed [${res.status}]: ${await res.text()}`);
  const body = (await res.json()) as { places?: PlaceDto[] };
  const competitors: Competitor[] = (body.places ?? []).flatMap((p) => {
    const lat = p.location?.latitude;
    const lng = p.location?.longitude;
    if (lat === undefined || lng === undefined || !p.id) return [];
    const types = p.types ?? [];
    const cat = cats.find((c) => p.primaryType === c.placesType || types.includes(c.placesType)) ?? cats[0]!;
    return [
      {
        id: p.id,
        name: p.displayName?.text ?? "Unnamed business",
        category: cat.id,
        area: params.location,
        rating: p.rating ?? null,
        ratingCount: p.userRatingCount ?? null,
        address: p.formattedAddress ?? "Address unavailable",
        lat,
        lng,
        distanceKm: Math.round(distanceKm(center, { lat, lng }) * 100) / 100,
      },
    ];
  });
  competitors.sort((a, b) => a.distanceKm - b.distanceKm);
  return summarise(params, center, competitors, {
    locationLabel: first.formatted_address ?? params.location,
    areaId: null,
    source: "google",
  });
}

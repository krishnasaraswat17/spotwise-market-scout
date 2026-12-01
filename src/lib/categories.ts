import type { CategoryId } from "./types";

export const CATEGORIES: { id: CategoryId; label: string; placesType: string; color: string }[] = [
  { id: "cafe", label: "Café", placesType: "cafe", color: "var(--chart-2)" },
  { id: "restaurant", label: "Restaurant", placesType: "restaurant", color: "var(--chart-1)" },
  { id: "grocery", label: "Grocery Store", placesType: "grocery_store", color: "var(--chart-3)" },
  { id: "gym", label: "Gym", placesType: "gym", color: "var(--chart-5)" },
  { id: "clothing", label: "Clothing Store", placesType: "clothing_store", color: "var(--chart-4)" },
];

export const RADII = [1, 2, 5] as const;

export function categoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? "All categories";
}
export function categoryColor(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.color ?? "var(--muted-foreground)";
}

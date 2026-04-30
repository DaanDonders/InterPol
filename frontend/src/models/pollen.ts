export interface PollenPoint {
    latitude: number;
    longitude: number;
    timestamp: string;
    intensity: number;
}

export interface PollenResponse {
    type: string;
    unit: string;
    data: PollenPoint[];
}

// Aligned with the Dutch session schema (bomen/grassen/kruiden):
//   tree  ↔ bomen
//   grass ↔ grassen
//   weed  ↔ kruiden
export type PollenType = "alder" | "birch" | "grass" | "mugwort" | "olive" | "ragweed" | "weed";

export const POLLEN_TYPES: readonly PollenType[] = ["grass", "tree", "weed"] as const;

export const POLLEN_TYPE_LABELS: Record<PollenType, string> = {
    grass: "Graspollen",
    tree: "Boompollen",
    weed: "Kruidpollen",
};

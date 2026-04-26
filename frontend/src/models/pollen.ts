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

export type PollenType = "alder" | "birch" | "grass" | "mugwort" | "olive" | "ragweed";
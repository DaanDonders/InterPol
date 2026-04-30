export interface RegionStrategy {
    getRegions(): RegionPoint[];
}

export interface RegionPoint {
    id: string;
    lat: number;
    lon: number;
}

export type NLRegion =
    | "north"
    | "south"
    | "east"
    | "west"
    | "central"
    | "randstad_west"
    | "randstad_south";
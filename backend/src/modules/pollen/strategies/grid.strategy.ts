export interface GridPoint {
    lat: number;
    lon: number;
}

export interface GridStrategy {
    generate(context?: {
        zoom?: number;
        device?: "mobile" | "desktop";
    }): GridPoint[];
}
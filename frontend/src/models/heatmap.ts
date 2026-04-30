export interface HeatmapPoint {
    latitude: number;
    longitude: number;
    intensity: number;
}

export type HeatmapData = HeatmapPoint[];

export interface HeatmapConfig {
    maxIntensity: number;
    radius: number;
    blur: number;
    maxZoom: number;
    opacity: number;
    gradient: Record<number, string>;
};
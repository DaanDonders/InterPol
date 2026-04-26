export type HeatmapPoint = [number, number, number];
// [lat, lng, intensity]

export type HeatmapData = HeatmapPoint[];

export interface HeatmapConfig {
    maxIntensity: number;
    radius: number;
    blur: number;
    maxZoom: number;
    opacity: number;
    gradient: Record<number, string>;
};
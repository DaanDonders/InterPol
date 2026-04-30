import { HeatmapPoint } from "@/src/models/heatmap";

export type Bounds = {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
};

export interface FieldModel {
    bounds: Bounds;
    samples: HeatmapPoint[];

    // Returns interpolated intensity at any coordinate
    getValue(lat: number, lng: number): number;
}
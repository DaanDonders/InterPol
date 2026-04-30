import { FieldModel, Bounds } from "./fieldModel";
import { HeatmapPoint } from "@/src/models/heatmap";
import { idwInterpolator } from "./interpolation/idw";

type Interpolator = (
    lat: number,
    lng: number,
    samples: HeatmapPoint[]
) => number;

export function createFieldModel(
    samples: HeatmapPoint[],
    bounds: Bounds,
    interpolator: Interpolator = idwInterpolator
): FieldModel {
    return {
        bounds,
        samples,

        getValue(lat: number, lng: number): number {
            return interpolator(lat, lng, samples);
        },
    };
}
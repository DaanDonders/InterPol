import { HeatmapConfig } from "../models/heatmap";
import { PollenType } from "../models/pollen";

// Shared green→yellow→orange→red ramp so users can compare types without
// recolor confusion. Per-type maxIntensity reflects rough European
// Aerobiology Society "high pollen" thresholds in grains/m³.
const SHARED_GRADIENT = {
    0.0: "#9ca3af", // gray-400 (no/very-low data)
    0.2: "#22c55e", // green-500
    0.5: "#eab308", // yellow-500
    0.8: "#f97316", // orange-500
    1.0: "#ef4444", // red-500
} as const;

export const HEATMAP_CONFIG: Record<PollenType, HeatmapConfig> = {
    grass: {
        maxIntensity: 50,
        radius: 28,
        opacity: 0.6,
        gradient: SHARED_GRADIENT,
    },
    tree: {
        maxIntensity: 100,
        radius: 28,
        opacity: 0.6,
        gradient: SHARED_GRADIENT,
    },
    weed: {
        maxIntensity: 50,
        radius: 28,
        opacity: 0.6,
        gradient: SHARED_GRADIENT,
    },
};

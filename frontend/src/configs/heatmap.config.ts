import { HeatmapConfig } from "../models/heatmap";
import { PollenType } from "../models/pollen";

export const HEATMAP_CONFIG: Record<PollenType, HeatmapConfig> = {
    grass: {
        maxIntensity: 100,
        radius: 20,
        opacity: 0.8,
        gradient: {
            0.2: "blue",
            0.5: "lime",
            0.8: "orange",
            1.0: "red",
        },
    },
    tree: {
        maxIntensity: 120,
        radius: 25,
        opacity: 0.7,
        gradient: {
            0.2: "cyan",
            0.5: "green",
            0.8: "yellow",
            1.0: "red",
        },
    },
};
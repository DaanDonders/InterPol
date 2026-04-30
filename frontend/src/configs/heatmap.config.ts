import { HeatmapConfig } from "../models/heatmap";
import { PollenType } from "../models/pollen";

const BASE_CONFIG: Omit<HeatmapConfig, "gradient" | "maxIntensity"> = {
    radius: 25,
    blur: 35,
    maxZoom: 12,
    opacity: 0.8,
};

export const HEATMAP_CONFIG: Record<PollenType, HeatmapConfig> = {
    alder: {
        ...BASE_CONFIG,
        maxIntensity: 100,
        gradient: {
            0.2: "blue",
            0.5: "lime",
            0.8: "orange",
            1: "red",
        },
    },

    birch: {
        ...BASE_CONFIG,
        maxIntensity: 100,
        gradient: {
            0.2: "blue",
            0.5: "lime",
            0.8: "orange",
            1: "red",
        },
    },

    grass: {
        ...BASE_CONFIG,
        maxIntensity: 100,
        gradient: {
            0.2: "blue",
            0.5: "lime",
            0.8: "orange",
            1: "red",
        },
    },

    mugwort: {
        ...BASE_CONFIG,
        maxIntensity: 100,
        gradient: {
            0.2: "blue",
            0.5: "lime",
            0.8: "orange",
            1: "red",
        },
    },

    olive: {
        ...BASE_CONFIG,
        radius: 25,       // slightly wider spread
        blur: 18,         // softer look
        maxIntensity: 120,
        opacity: 0.7,
        gradient: {
            0.2: "cyan",
            0.5: "green",
            0.8: "yellow",
            1: "red",
        },
    },

    ragweed: {
        ...BASE_CONFIG,
        maxIntensity: 100,
        gradient: {
            0.2: "#4cc9f0",
            0.5: "#90dbf4",
            0.8: "#f72585",
            1: "#b5179e",
        },
    },
};

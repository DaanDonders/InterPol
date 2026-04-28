import { describe, it, expect } from "vitest";
import { HeatmapService } from "./heatmapService";
import { HEATMAP_CONFIG } from "../configs/heatmap.config";

describe("HeatmapService", () => {
    it("transforms semi-raw pollen data into heatmap format", async () => {
        const mockFetch = async () => ({
            type: "grass",
            unit: "index",
            data: [
                {
                    latitude: 52,
                    longitude: 5,
                    timestamp: "2026-01-01",
                    intensity: 50,
                },
            ],
        });

        const service = new HeatmapService(mockFetch, testConfig);

        const result = await service.getHeatmapData("grass");

        expect(result).toEqual([
            [52, 5, 0.5],
        ]);
    });

    it("returns empty array when no data", async () => {
        const mockFetch = async () => ({
            type: "grass",
            unit: "index",
            data: [],
        });

        const service = new HeatmapService(mockFetch, testConfig);

        const result = await service.getHeatmapData("grass");

        expect(result).toEqual([]);

    });

    const testConfig = {
        grass: {
            maxIntensity: 100,
            radius: 20,
            opacity: 0.8,
            gradient: {},
        },
        tree: {
            maxIntensity: 100,
            radius: 20,
            opacity: 0.8,
            gradient: {},
        },
        weed: {
            maxIntensity: 100,
            radius: 20,
            opacity: 0.8,
            gradient: {},
        },
    };
});
import { describe, it, expect } from "vitest";
import { PollenService } from "./pollen.service";
import { PollenPoint } from "./pollen.types";

describe("PollenService", () => {
    const mockAdapter = {
        fetchRawPollen: async (type: string): Promise<PollenPoint[]> => [
            {
                latitude: 52,
                longitude: 5,
                timestamp: "2026-01-01",
                intensity: 50,
            },
        ],
    };

    it("returns correct pollen response structure", async () => {
        const service = new PollenService(mockAdapter as any);

        const result = await service.getPollen("grass");

        expect(result).toEqual({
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
    });

    it("throws error for invalid pollen type", async () => {
        const service = new PollenService(mockAdapter as any);

        await expect(service.getPollen("invalid")).rejects.toThrow(
            "Invalid pollen type"
        );
    });
});
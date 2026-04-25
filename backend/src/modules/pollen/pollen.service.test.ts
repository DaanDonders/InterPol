import { describe, it, expect, vi } from "vitest";
import { PollenService } from "./pollen.service";
import { PollenPoint } from "./pollen.types";

describe("PollenService", () => {
    const mockPoint: PollenPoint = {
        latitude: 52,
        longitude: 5,
        timestamp: "2026-01-01",
        intensity: 50,
    };

    const createMockAdapter = () => ({
        fetchPoint: vi.fn().mockResolvedValue(mockPoint),
        fetchBatch: vi.fn().mockResolvedValue([mockPoint]),
    });

    // -----------------------------
    // SINGLE POINT
    // -----------------------------
    it("returns correct pollen response structure (single)", async () => {
        const adapter = createMockAdapter();
        const service = new PollenService(adapter as any);

        const result = await service.getPollen("grass");

        expect(result).toEqual({
            type: "grass",
            unit: "index",
            data: [mockPoint],
        });

        expect(adapter.fetchPoint).toHaveBeenCalled();
    });

    // -----------------------------
    // INVALID TYPE
    // -----------------------------
    it("throws error for invalid pollen type", async () => {
        const adapter = createMockAdapter();
        const service = new PollenService(adapter as any);

        await expect(service.getPollen("invalid")).rejects.toThrow(
            "Invalid pollen type"
        );
    });

    // -----------------------------
    // CACHE TEST
    // -----------------------------
    it("uses cache on repeated calls", async () => {
        const adapter = createMockAdapter();
        const service = new PollenService(adapter as any);

        await service.getPollen("grass");
        await service.getPollen("grass");

        expect(adapter.fetchPoint).toHaveBeenCalledTimes(1);
    });

    // -----------------------------
    // BATCH MODE (GRID)
    // -----------------------------
    it("returns batch pollen data correctly", async () => {
        const adapter = createMockAdapter();
        const service = new PollenService(adapter as any);

        const mockGrid = {
            generate: vi.fn().mockReturnValue([
                { lat: 52.1, lon: 4.9 },
                { lat: 52.2, lon: 5.0 },
            ]),
        };

        const result = await service.getPollenBatch("grass", mockGrid as any);

        expect(result.type).toBe("grass");
        expect(result.data.length).toBeGreaterThan(0);

        expect(mockGrid.generate).toHaveBeenCalledTimes(1);
        expect(adapter.fetchBatch).toHaveBeenCalledTimes(1);
    });
});
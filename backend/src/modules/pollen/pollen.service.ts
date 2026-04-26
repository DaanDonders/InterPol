import { ExternalPollenAdapter } from "./externalPollen.adapter";
import { GridStrategy } from "./grid/grid.strategy";
import { PollenResponse, PollenPoint } from "./pollen.types";
import { isValidPollenPoint } from "./pollen.validation";

export class PollenService {
    private cache = new Map<string, { data: PollenResponse; expiry: number }>();
    private readonly TTL = 15 * 60 * 1000;

    constructor(private adapter: ExternalPollenAdapter) { }

    // -----------------------------
    // SINGLE POINT VERSION (still using hardcoded coordinates)
    // -----------------------------
    async getPollen(type: string): Promise<PollenResponse> {
        this.validateType(type);

        const cacheKey = `single:${type}`;

        const cached = this.cache.get(cacheKey);
        if (cached && cached.expiry > Date.now()) {
            return cached.data;
        }

        const point: PollenPoint = await this.adapter.fetchPoint(
            52.37,
            4.89,
            type,
            new Date().toISOString()
        );

        const cleanedData = isValidPollenPoint(point)
            ? [point]
            : [];

        const response: PollenResponse = {
            type,
            unit: "index",
            data: cleanedData,
        };

        this.cache.set(cacheKey, {
            data: response,
            expiry: Date.now() + this.TTL,
        });

        return response;
    }

    // -----------------------------
    // BATCH VERSION (HEATMAP)
    // -----------------------------
    async getPollenBatch(type: string, grid: GridStrategy): Promise<PollenResponse> {
        this.validateType(type);

        const cacheKey = `batch:${type}:${grid.constructor.name}`;

        const cached = this.cache.get(cacheKey);
        if (cached && cached.expiry > Date.now()) {
            return cached.data;
        }

        const time = new Date().toISOString();

        const gridPoints = grid.generate();

        const points: PollenPoint[] = await this.adapter.fetchBatch(
            gridPoints.map(p => ({
                lat: p.lat,
                lon: p.lon,
                type,
                time
            }))
        );

        const cleanedData = points.filter(isValidPollenPoint);

        const response: PollenResponse = {
            type,
            unit: "index",
            data: cleanedData,
        };

        this.cache.set(cacheKey, {
            data: response,
            expiry: Date.now() + this.TTL,
        });

        return response;
    }

    // -----------------------------
    // VALIDATION
    // -----------------------------
    private validateType(type: string) {
        const allowed = ["alder", "birch", "grass", "mugwort", "olive", "ragweed"];

        if (!allowed.includes(type)) {
            throw new Error(`Invalid pollen type: ${type}`);
        }
    }
}
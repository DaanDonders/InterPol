import { log } from "console";
import { ExternalPollenAdapter } from "./externalPollen.adapter";
import { PollenResponse, PollenPoint } from "./pollen.types";
import { isValidPollenPoint } from "./pollen.validation";
import { RegionStrategy } from "./strategies/region.strategy";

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
    async getPollenBatch(type: string, strategy: RegionStrategy): Promise<PollenResponse> {
        this.validateType(type);

        const cacheKey = `batch:${type}:${strategy.constructor.name}`;

        const cached = this.cache.get(cacheKey);
        if (cached && cached.expiry > Date.now()) {
            console.log(cached.data);
            return cached.data;
        }

        const time = new Date().toISOString();

        const regions = strategy.getRegions();

        const regionData = await Promise.all(
            regions.map(r =>
                this.adapter.fetchPoint(r.lat, r.lon, type, time)
            )
        );

        const cleanedData = regionData.filter(isValidPollenPoint);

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
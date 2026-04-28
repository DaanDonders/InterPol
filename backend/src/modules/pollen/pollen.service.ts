import { ExternalPollenAdapter } from "./externalPollen.adapter";
import { PollenResponse } from "./pollen.types";
import { isValidPollenPoint } from "./pollen.validation";

export class PollenService {
    private cache = new Map<string, { data: PollenResponse; expiry: number }>;
    private readonly TTL = 15 * 60 * 1000;

    constructor(private adapter: ExternalPollenAdapter) { }

    async getPollen(type: string): Promise<PollenResponse> {
        this.validateType(type);

        // CACHE HIT
        const cached = this.cache.get(type);
        if (cached) {
            if (cached.expiry > Date.now()) {
                return cached.data;
            }

            // expired → clean it up
            this.cache.delete(type);
        }

        // CACHE MISS
        const rawData = await this.adapter.fetchRawPollen(type);

        const cleanedData = rawData.filter((point) => {
            const valid = isValidPollenPoint(point);

            if (!valid) {
                console.warn("Invalid pollen point filtered:", point);
            }

            return valid;
        });
        const response: PollenResponse = {
            type,
            unit: "index",
            data: cleanedData,
        };

        const expiry = Date.now() + this.TTL;

        this.cache.set(type, {
            data: response,
            expiry,
        });

        return response;
    }

    private validateType(type: string) {
        const allowed = ["grass", "tree"];

        if (!allowed.includes(type)) {
            throw new Error(`Invalid pollen type: ${type}`);
        }
    }
}
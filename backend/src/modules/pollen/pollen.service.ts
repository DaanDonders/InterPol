import { ExternalPollenAdapter } from "./externalPollen.adapter";
import { PollenResponse } from "./pollen.types";

export class PollenService {
    private cache = new Map<string, PollenResponse>();

    constructor(private adapter: ExternalPollenAdapter) { }

    async getPollen(type: string): Promise<PollenResponse> {
        this.validateType(type);

        // CACHE HIT
        if (this.cache.has(type)) {
            return this.cache.get(type)!;
        }
        // CACHE MISS
        const data = await this.adapter.fetchRawPollen(type);

        const response: PollenResponse = {
            type,
            unit: "index",
            data,
        };

        this.cache.set(type, response);

        return response;
    }

    private validateType(type: string) {
        const allowed = ["grass", "tree"];

        if (!allowed.includes(type)) {
            throw new Error(`Invalid pollen type: ${type}`);
        }
    }
}
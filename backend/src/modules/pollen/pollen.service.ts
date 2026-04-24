import { ExternalPollenAdapter } from "./externalPollen.adapter";
import { PollenResponse } from "./pollen.types";

export class PollenService {
    constructor(private adapter: ExternalPollenAdapter) { }

    async getPollen(type: string): Promise<PollenResponse> {
        this.validateType(type);

        const data = await this.adapter.fetchRawPollen(type);

        return {
            type,
            unit: "index",
            data,
        };
    }

    private validateType(type: string) {
        const allowed = ["grass", "tree"];

        if (!allowed.includes(type)) {
            throw new Error(`Invalid pollen type: ${type}`);
        }
    }
}
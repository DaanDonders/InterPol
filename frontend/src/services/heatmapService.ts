import { FetchPollenFn } from "../api/pollenApi.types";
import { PollenType } from "../models/pollen";
import { HeatmapConfig } from "../models/heatmap";
import { createFieldModel, Bounds } from "../domain/field";

export class HeatmapService {
    constructor(
        private fetchPollen: FetchPollenFn,
        private config: Record<PollenType, HeatmapConfig>
    ) { }

    async getField(type: PollenType) {
        const response = await this.fetchPollen(type);
        const config = this.config[type];

        if (!config) {
            throw new Error(`Missing heatmap config for type: ${type}`);
        }

        // Netherlands bounds (move to config later)
        const bounds: Bounds = {
            minLat: 50.75,
            maxLat: 53.7,
            minLng: 3.3,
            maxLng: 7.2,
        };

        const field = createFieldModel(
            response.data,
            bounds
        );

        return {
            field,
            config,
        };
    }
}
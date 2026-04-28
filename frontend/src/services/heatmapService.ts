import { FetchPollenFn } from "../api/pollenApi.types";
import { PollenType } from "../models/pollen";
import { HeatmapConfig, HeatmapData } from "../models/heatmap";
import { PollenResponse } from "../models/pollen";
import { log } from "util";

export class HeatmapService {
    constructor(
        private fetchPollen: FetchPollenFn,
        private config: Record<PollenType, HeatmapConfig>
    ) { }

    async getHeatmapData(type: PollenType) {
        const response = await this.fetchPollen(type);
        const config = this.config[type];

        if (!config) {
            throw new Error(`Missing heatmap config for type: ${type}`);
        }

        return {
            data: this.transformToHeatmap(response, config),
            config,
        };
    }

    private transformToHeatmap(response: PollenResponse, config: HeatmapConfig): HeatmapData {
        return response.data.map(point => [
            point.latitude,
            point.longitude,
            Math.log1p(point.intensity) / Math.log1p(config.maxIntensity)
        ]);
    }
}
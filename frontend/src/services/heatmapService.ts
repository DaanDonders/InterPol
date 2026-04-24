import { FetchPollenFn } from "../api/pollenApi.types";
import { HeatmapData } from "../models/heatmap";
import { PollenResponse } from "../models/pollen";
import { normalizeIntensity } from "../utils/intensity";

export class HeatmapService {
    constructor(private fetchPollen: FetchPollenFn) { }

    async getHeatmapData(type: string): Promise<HeatmapData> {
        const response = await this.fetchPollen(type);
        return this.transformToHeatmap(response);
    }

    private transformToHeatmap(response: PollenResponse): HeatmapData {
        return response.data.map(point => [
            point.latitude,
            point.longitude,
            normalizeIntensity(point.intensity)
        ]);
    }
}
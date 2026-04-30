import { HeatmapController } from "../controllers/heatmapController";
import { HeatmapService } from "../services/heatmapService";
import { fetchPollen } from "../api/pollenApiClient";
import { HEATMAP_CONFIG } from "../configs/heatmap.config";

export function createHeatmapController() {
    const service = new HeatmapService(fetchPollen, HEATMAP_CONFIG);

    return new HeatmapController(service);
}
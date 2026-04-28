import { HeatmapService } from "../services/heatmapService";
import { PollenType } from "../models/pollen";

export class HeatmapController {
    private selectedType: PollenType = "grass";

    constructor(private service: HeatmapService) { }

    async loadData() {
        return this.service.getHeatmapData(this.selectedType);
    }

    async setType(type: PollenType) {
        this.selectedType = type;
        return this.loadData();
    }

    getType() {
        return this.selectedType;
    }
}
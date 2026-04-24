import { HeatmapService } from "../services/heatmapService";

export type PollenType = "grass" | "tree";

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
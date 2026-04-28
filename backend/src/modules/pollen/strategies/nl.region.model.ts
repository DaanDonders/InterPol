import { RegionPoint } from "./region.strategy";
import { RegionStrategy } from "./region.strategy";

export class NLRegionModel implements RegionStrategy {
    getRegions(): RegionPoint[] {
        return [
            { id: "north", lat: 53.22, lon: 6.56 },
            { id: "south", lat: 51.44, lon: 5.48 },
            { id: "east", lat: 52.11, lon: 6.45 },
            { id: "west", lat: 52.95, lon: 4.75 },
            { id: "central", lat: 52.09, lon: 5.12 },
            { id: "randstad_west", lat: 52.37, lon: 4.90 },
            { id: "randstad_south", lat: 51.92, lon: 4.48 },
        ];
    }
}
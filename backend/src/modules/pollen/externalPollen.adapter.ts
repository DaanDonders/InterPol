import { PollenPoint } from "./pollen.types";

export class ExternalPollenAdapter {
    async fetchRawPollen(type: string): Promise<PollenPoint[]> {
        // MOCK API DATA
        return [
            {
                latitude: 52.37,
                longitude: 4.89,
                timestamp: new Date().toISOString(),
                intensity: 75,
            },
            {
                latitude: 52.1,
                longitude: 5.12,
                timestamp: new Date().toISOString(),
                intensity: 40,
            },
        ];
    }
}
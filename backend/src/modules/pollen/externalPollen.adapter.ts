// services/PollenServicesAPI.ts
//deze class verzorgt api calls na de Externe api van Meteo. Tot 20000calls per maand zijn gratis.
//Dus voor dit project prima.
//In de documentatie https://open-meteo.com/en/docs/air-quality-api?hourly=alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen#location_and_time
//staat uitgelegd hoe je bepaalde informatie kan opvragen.
//momenteel bouwt de getPollen functie een URL, aan de hand van meegegeven coordinaten en current time. De JSON returnt pollencount van dat moment op een hardcoded locatie op inclusief metadata.
//de functie wordt aangeroepen in routes/pollenRoutes

import axios from "axios";
import { PollenPoint } from "./pollen.types";
import { log } from "console";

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

    async fetchPoint(
        lat: number,
        lon: number,
        type: string,
        time: string
    ): Promise<PollenPoint> {
        const response = await axios.get(
            "https://air-quality-api.open-meteo.com/v1/air-quality",
            {
                params: {
                    latitude: lat,
                    longitude: lon,
                    hourly: `${type}_pollen`,
                    timezone: "auto"
                }
            }
        );
        return this.mapToPollenPoint(response.data, lat, lon, time, type);
    }

    async fetchBatch(requests: Array<{
        lat: number;
        lon: number;
        type: string;
        time: string;
    }>): Promise<PollenPoint[]> {

        const results = await Promise.all(
            requests.map(r =>
                this.fetchPoint(r.lat, r.lon, r.type, r.time)
            )
        );
        return results;
    }

    private mapToPollenPoint(
        data: any,
        lat: number,
        lon: number,
        time: string,
        type: string
    ): PollenPoint {

        return {
            latitude: lat,
            longitude: lon,
            timestamp: time,
            intensity: data?.hourly?.[`${type}_pollen`]?.[0] ?? 0,
        };
    }
}
import { PollenPoint } from "./pollen.types";
import { getCurrentTime } from "../../system/time";

// Use the existing Open-Meteo client from the externe-api branch.
const { getPollen } = require("../../Services/PollenAPI");

type Station = { name: string; lat: number; lon: number };

// Spread of NL cities so the heatmap covers the country, not a single point.
// Open-Meteo charges per (lat,lon) so 7 cities × max ~96 calls/day stays well
// inside the 20k/month free tier.
const NL_STATIONS: Station[] = [
    { name: "Amsterdam", lat: 52.37, lon: 4.89 },
    { name: "Rotterdam", lat: 51.92, lon: 4.48 },
    { name: "Utrecht", lat: 52.09, lon: 5.12 },
    { name: "Den Haag", lat: 52.07, lon: 4.30 },
    { name: "Eindhoven", lat: 51.44, lon: 5.48 },
    { name: "Groningen", lat: 53.22, lon: 6.57 },
    { name: "Maastricht", lat: 50.85, lon: 5.69 },
];

// Each frontend pollen type maps to one or more hourly fields in the
// Open-Meteo response. Names align with the Dutch session schema:
//   tree  ↔ bomen     grass ↔ grassen     weed ↔ kruiden
const TYPE_FIELDS: Record<string, string[]> = {
    grass: ["grass_pollen"],
    tree: ["alder_pollen", "birch_pollen", "olive_pollen"],
    weed: ["mugwort_pollen", "ragweed_pollen"],
};

interface OpenMeteoResponse {
    hourly?: Record<string, (number | null)[]>;
}

export class ExternalPollenAdapter {
    async fetchRawPollen(type: string): Promise<PollenPoint[]> {
        const fields = TYPE_FIELDS[type];
        if (!fields) return [];

        const currentTime = getCurrentTime();
        const timestamp = new Date().toISOString();

        const results = await Promise.allSettled(
            NL_STATIONS.map(async (station) => {
                const data: OpenMeteoResponse = await getPollen(
                    station.lat,
                    station.lon,
                    currentTime,
                );
                const intensity = pickMaxIntensity(data, fields);
                return {
                    latitude: station.lat,
                    longitude: station.lon,
                    timestamp,
                    intensity,
                } satisfies PollenPoint;
            }),
        );

        // Drop any station whose API call failed; let the rest through.
        return results
            .filter(
                (r): r is PromiseFulfilledResult<PollenPoint> =>
                    r.status === "fulfilled",
            )
            .map((r) => r.value);
    }
}

function pickMaxIntensity(
    data: OpenMeteoResponse,
    fields: string[],
): number {
    let max = 0;
    for (const field of fields) {
        const value = data.hourly?.[field]?.[0];
        if (typeof value === "number" && value > max) max = value;
    }
    return max;
}

import { GridPoint, GridStrategy } from "./grid.strategy";

export class NLDenseGrid implements GridStrategy {
    generate(): GridPoint[] {
        const points: GridPoint[] = [];

        for (let lat = 50.8; lat <= 53.5; lat += 0.15) {
            for (let lon = 3.3; lon <= 7.3; lon += 0.15) {
                // light filter to reduce sea bias
                if (lon < 3.6 && lat < 51.8) continue;

                points.push({ lat, lon });
            }
        }

        return points;
    }
}
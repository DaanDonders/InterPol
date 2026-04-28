import { GridPoint, GridStrategy } from "./grid.strategy";

export class NLMediumGrid implements GridStrategy {
    generate(): GridPoint[] {
        const points: GridPoint[] = [];

        const latSteps = [51.2, 51.8, 52.2, 52.6, 53.0];
        const lonSteps = [3.5, 4.2, 5.0, 5.8, 6.6];

        for (const lat of latSteps) {
            for (const lon of lonSteps) {
                points.push({ lat, lon });
            }
        }

        // filter obvious sea bias (west edge cleanup)
        return points.filter(p => !(p.lon < 3.2 && p.lat < 52.0));
    }
}
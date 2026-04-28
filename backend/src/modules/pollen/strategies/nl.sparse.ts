import { GridPoint, GridStrategy } from "./grid.strategy";

export class NLSparseGrid implements GridStrategy {
    generate(): GridPoint[] {
        return [
            { lat: 52.37, lon: 4.90 }, // Amsterdam
            { lat: 51.92, lon: 4.48 }, // Rotterdam
            { lat: 52.09, lon: 5.12 }, // Utrecht
            { lat: 51.44, lon: 5.48 }, // Eindhoven
            { lat: 53.22, lon: 6.56 }, // Groningen
            { lat: 52.08, lon: 4.30 }, // The Hague
            { lat: 52.30, lon: 4.80 }, // Schiphol
            { lat: 52.10, lon: 5.70 }, // Veluwe
            { lat: 51.60, lon: 4.70 }, // SW
            { lat: 53.00, lon: 5.80 }, // NW
        ];
    }
}
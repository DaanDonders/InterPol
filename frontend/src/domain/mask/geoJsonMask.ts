import { pointInPolygon } from "./pointInPolygon";

export type LatLng = { lat: number; lng: number };

export type GeoJsonGeometry =
    | {
        type: "Polygon";
        coordinates: number[][][];
    }
    | {
        type: "MultiPolygon";
        coordinates: number[][][][];
    }
    | {
        type: "GeometryCollection";
        geometries: GeoJsonGeometry[];
    };

export class GeoJsonMask {
    private polygons: LatLng[][];

    constructor(geoJson: GeoJsonGeometry) {
        this.polygons = this.flatten(geoJson);
    }

    contains(lat: number, lng: number): boolean {
        for (const polygon of this.polygons) {
            if (pointInPolygon({ lat, lng }, polygon)) {
                return true;
            }
        }
        return false;
    }

    // =========================
    // Geometry normalization
    // =========================

    private flatten(geoJson: GeoJsonGeometry): LatLng[][] {
        switch (geoJson.type) {
            case "Polygon":
                return [this.ringToLatLng(geoJson.coordinates[0])];

            case "MultiPolygon":
                return geoJson.coordinates.map(p =>
                    this.ringToLatLng(p[0])
                );

            case "GeometryCollection":
                return geoJson.geometries.flatMap(g =>
                    this.flatten(g)
                );

            default:
                return [];
        }
    }

    private ringToLatLng(ring: number[][]): LatLng[] {
        return ring.map(([lng, lat]) => ({ lat, lng }));
    }
}
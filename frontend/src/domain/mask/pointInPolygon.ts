export type Point = {
    lat: number;
    lng: number;
};

// Ray-casting algorithm
export function pointInPolygon(point: Point, polygon: Point[]): boolean {
    let inside = false;

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].lng, yi = polygon[i].lat;
        const xj = polygon[j].lng, yj = polygon[j].lat;

        const intersect =
            yi > point.lat !== yj > point.lat &&
            point.lng <
            ((xj - xi) * (point.lat - yi)) / (yj - yi + 0.0000001) + xi;

        if (intersect) inside = !inside;
    }

    return inside;
}
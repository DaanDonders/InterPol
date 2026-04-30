import { HeatmapPoint } from "@/src/models/heatmap";

export function idwInterpolator(
    lat: number,
    lng: number,
    samples: HeatmapPoint[],
    power = 1.2
): number {
    let weightedSum = 0;
    let totalWeight = 0;

    for (const sample of samples) {
        const dLat = lat - sample.latitude;
        const dLng = lng - sample.longitude;

        const distance = Math.sqrt(dLat * dLat + dLng * dLng);

        // If we're basically on a sample point → return directly
        if (distance < 0.0001) {
            return sample.intensity;
        }

        const weight = 1 / Math.pow(distance, power);

        weightedSum += sample.intensity * weight;
        totalWeight += weight;
    }

    return totalWeight === 0 ? 0 : weightedSum / totalWeight;
}
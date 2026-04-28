import type { Layer, Map as LeafletMap } from "leaflet";
import { HeatmapData, HeatmapConfig } from "../models/heatmap";

// Pick the gradient color whose threshold is the highest one not exceeding
// the normalized intensity (0..1). Falls back to the lowest stop's color so
// every point gets a color.
function pickColor(
    intensity: number,
    gradient: HeatmapConfig["gradient"],
): string {
    const stops = Object.keys(gradient)
        .map(Number)
        .sort((a, b) => a - b);
    let chosen = gradient[stops[0]];
    for (const stop of stops) {
        if (intensity >= stop) chosen = gradient[stop];
    }
    return chosen;
}

export async function addHeatmapLayer(
    map: LeafletMap,
    data: HeatmapData,
    config: HeatmapConfig,
): Promise<Layer> {
    const L = await import("leaflet");

    const layer = L.layerGroup();

    data.forEach(([lat, lng, intensity]) => {
        const color = pickColor(intensity, config.gradient);
        L.circleMarker([lat, lng], {
            radius: config.radius * (0.4 + intensity * 0.8),
            color,
            fillColor: color,
            fillOpacity: config.opacity,
            weight: 1,
        }).addTo(layer);
    });

    layer.addTo(map);
    return layer;
}

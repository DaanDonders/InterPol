import type { Map as LeafletMap } from "leaflet";
import { HeatmapData } from "../models/heatmap";

export async function addHeatmapLayer(
    map: LeafletMap,
    data: HeatmapData
) {
    const L = await import("leaflet");

    const layer = L.layerGroup();

    data.forEach(([lat, lng, intensity]) => {
        L.circleMarker([lat, lng], {
            radius: 5 + intensity * 10,
            color: "red",
            fillOpacity: 0.5,
        }).addTo(layer);
    });

    layer.addTo(map);

    return layer;
}
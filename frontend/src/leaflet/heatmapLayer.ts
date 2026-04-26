"use client";

import L from "leaflet";
import "leaflet.heat";

export async function addHeatmapLayer(
    map: any,
    data: any,
    config: any) {

    const heatLayer = (L as any).heatLayer(data, {
        radius: config.radius,
        blur: config.blur,
        maxZoom: config.maxZoom,
        max: 1,
        gradient: config.gradient,
        minOpacity: config.opacity,
    });

    heatLayer.addTo(map);

    return heatLayer;
}
"use client";

export async function addHeatmapLayer(
    map: any,
    data: any,
    config: any
) {
    if (typeof window === "undefined") return;

    const L = (window as any).L;

    // 👇 wait for plugin to attach
    let retries = 0;
    while (!L?.heatLayer) {
        if (retries > 20) {
            throw new Error("leaflet.heat failed to load");
        }
        await new Promise(res => setTimeout(res, 50));
        retries++;
    }

    const heatLayer = L.heatLayer(data, {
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
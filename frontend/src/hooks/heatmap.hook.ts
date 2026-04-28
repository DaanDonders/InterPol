import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Layer } from "leaflet";
import { HeatmapData, HeatmapConfig } from "../models/heatmap";
import { addHeatmapLayer } from "../leaflet/heatmapLayer";

export function useHeatmap(data: HeatmapData, config: HeatmapConfig) {
    const mapRef = useRef<LeafletMap | null>(null);
    const layerRef = useRef<Layer | null>(null);
    const [ready, setReady] = useState(false);

    function onMapReady(map: LeafletMap) {
        mapRef.current = map;
        setReady(true);
    }

    useEffect(() => {
        if (!ready || !mapRef.current || !config) return;

        let cancelled = false;
        const map = mapRef.current;

        // Drop the previous layer before painting the new one. Doing this
        // synchronously (vs. inside the async IIFE) avoids a brief flash where
        // both layers are stacked on the map.
        layerRef.current?.remove();
        layerRef.current = null;

        if (data.length === 0) return;

        (async () => {
            const layer = await addHeatmapLayer(map, data, config);
            if (cancelled) {
                layer.remove();
                return;
            }
            layerRef.current = layer;
        })();

        return () => {
            cancelled = true;
        };
    }, [data, ready, config]);

    return { onMapReady };
}

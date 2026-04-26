import { useEffect, useRef, useState } from "react";
import { HeatmapData, HeatmapConfig } from "../models/heatmap";
import { addHeatmapLayer } from "../leaflet/heatmapLayer";

type LeafletMap = L.Map;
type LeafletLayer = L.Layer;

export function useHeatmap(data: HeatmapData, config: HeatmapConfig) {
    const mapRef = useRef<LeafletMap | null>(null);
    const layerRef = useRef<LeafletLayer | null>(null);
    const [ready, setReady] = useState(false);

    function onMapReady(map: any) {
        mapRef.current = map;
        setReady(true);
    }

    useEffect(() => {
        if (!ready || !mapRef.current || data.length === 0) return;

        let cancelled = false;

        (async () => {
            // Safer cleanup
            if (layerRef.current && mapRef.current) {
                mapRef.current.removeLayer(layerRef.current);
            }

            const layer = await addHeatmapLayer(
                mapRef.current,
                data,
                config
            );

            if (!cancelled) {
                layerRef.current = layer;
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [data, config, ready]);

    return {
        onMapReady,
    };
}
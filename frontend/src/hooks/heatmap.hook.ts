import { useEffect, useRef, useState } from "react";
import { HeatmapData } from "../models/heatmap";
import { addHeatmapLayer } from "../leaflet/heatmapLayer";

type LeafletMap = L.Map;
type LeafletLayer = L.Layer;

export function useHeatmap(data: HeatmapData) {
    const mapRef = useRef<LeafletMap | null>(null);
    const layerRef = useRef<LeafletLayer | null>(null);
    const [ready, setReady] = useState(false);

    function onMapReady(map: LeafletMap) {
        mapRef.current = map;
        setReady(true);
    }

    useEffect(() => {
        if (!ready || !mapRef.current || data.length === 0) return;

        let cancelled = false;

        (async () => {
            // remove old layer safely
            if (
                layerRef.current &&
                typeof layerRef.current.remove === "function"
            ) {
                layerRef.current.remove();
            }

            const layer = await addHeatmapLayer(mapRef.current!, data);

            if (!cancelled) {
                layerRef.current = layer;
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [data, ready]);

    return {
        onMapReady,
    };
}
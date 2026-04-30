import { useEffect, useRef, useState } from "react";
import { FieldModel } from "../domain/field";
import { addCanvasFieldLayer } from "../leaflet/heatmapLayer";

type LeafletMap = any;
type LeafletLayer = any;

export function useHeatmap(field: FieldModel | null) {
    const mapRef = useRef<LeafletMap | null>(null);
    const layerRef = useRef<Layer | null>(null);
    const [ready, setReady] = useState(false);

    function onMapReady(map: LeafletMap) {
        mapRef.current = map;
        setReady(true);
    }

    useEffect(() => {
        if (!ready || !mapRef.current || !field) return;

        let cancelled = false;
        const map = mapRef.current;

        // Drop the previous layer before painting the new one. Doing this
        // synchronously (vs. inside the async IIFE) avoids a brief flash where
        // both layers are stacked on the map.
        layerRef.current?.remove();
        layerRef.current = null;

        if (data.length === 0) return;

        (async () => {
            // cleanup previous layer
            if (layerRef.current && mapRef.current) {
                mapRef.current.removeLayer(layerRef.current);
            }

            const layer = addCanvasFieldLayer(mapRef.current, field);

            if (!cancelled) {
                layerRef.current = layer;
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [field, ready]);

    return { onMapReady };
}

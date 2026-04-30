import { useEffect, useRef, useState } from "react";
import { FieldModel } from "../domain/field";
import { addCanvasFieldLayer } from "../leaflet/heatmapLayer";

type LeafletMap = any;
type LeafletLayer = any;

export function useHeatmap(field: FieldModel | null) {
    const mapRef = useRef<LeafletMap | null>(null);
    const layerRef = useRef<LeafletLayer | null>(null);
    const [ready, setReady] = useState(false);

    function onMapReady(map: any) {
        mapRef.current = map;
        setReady(true);
    }

    useEffect(() => {
        if (!ready || !mapRef.current || !field) return;

        let cancelled = false;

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

    return {
        onMapReady,
    };
}

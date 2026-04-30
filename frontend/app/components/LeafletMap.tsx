"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

type Props = {
    center?: [number, number];
    zoom?: number;
    onMapReady?: (map: any) => void;
};

// Center of NL — sensible default that frames all 7 station markers.
const NL_CENTER: [number, number] = [52.1, 5.3];

export default function LeafletMap({
    center = NL_CENTER,
    zoom = 7,
    onMapReady,
}: Props) {
    const mapRef = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const onMapReadyRef = useRef(onMapReady);

    // Keep the latest onMapReady callable without retriggering map init.
    useEffect(() => {
        onMapReadyRef.current = onMapReady;
    }, [onMapReady]);

    // Initialise the map once. We deliberately omit `center`/`zoom` from the
    // dep array — re-initialising the map on every prop change would tear
    // down all overlays. Prop changes are propagated via the second effect.
    useEffect(() => {
        if (!containerRef.current || mapRef.current) return;

        const L = (window as any).L;

        if (!L) {
            console.error("Leaflet not loaded yet");
            return;
        }

        const map = L.map(containerRef.current).setView(center, zoom);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors",
        }).addTo(map);

        mapRef.current = map;
        onMapReadyRef.current?.(map);

        return () => {
            map.remove();
            mapRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Update the view when the parent passes new coords or zoom.
    useEffect(() => {
        mapRef.current?.setView(center, zoom);
    }, [center, zoom]);

    return <div ref={containerRef} className="w-full h-[500px]" />;
}

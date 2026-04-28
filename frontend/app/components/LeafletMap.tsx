"use client";

import { useEffect, useRef } from "react";

type Props = {
    center?: [number, number];
    zoom?: number;
    onMapReady?: (map: any) => void;
};

export default function LeafletMap({
    center = [52.37, 4.89],
    zoom = 8,
    onMapReady,
}: Props) {
    const mapRef = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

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

        onMapReady?.(map);

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, []);

    return (
        <div
            ref={containerRef}
            style={{ height: "500px", width: "100%" }}
        />
    );
}
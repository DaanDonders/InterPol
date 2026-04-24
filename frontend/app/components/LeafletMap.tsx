"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";

type Props = {
    center?: [number, number];
    zoom?: number;
    onMapReady?: (map: L.Map) => void;
};

export default function LeafletMap({
    center = [52.37, 4.89],
    zoom = 8,
    onMapReady,
}: Props) {
    const mapRef = useRef<L.Map | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!containerRef.current || mapRef.current) return;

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
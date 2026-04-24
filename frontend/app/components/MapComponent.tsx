"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";

import { HeatmapData } from "../../src/models/heatmap";
import { createHeatmapController } from "../../src/composition/heatmap.composition";
import { useHeatmap } from "../../src/hooks/heatmap.hook";

const LeafletMap = dynamic(
    () => import("../components/LeafletMap"),
    { ssr: false }
);

export default function MapComponent() {
    const [data, setData] = useState<HeatmapData>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const controller = useMemo(createHeatmapController, []);

    const { onMapReady } = useHeatmap(data);

    useEffect(() => {
        async function load() {
            try {
                const heatmap = await controller.loadData();
                setData(heatmap);
            } catch (err) {
                console.error(err);
                setError("Failed to load data");
            } finally {
                setLoading(false);
            }
        }

        load();
    }, [controller]);

    if (loading) return <p>Loading heatmap...</p>;
    if (error) return <p>{error}</p>;

    return <LeafletMap onMapReady={onMapReady} />;
}
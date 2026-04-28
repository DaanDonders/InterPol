"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";

import { HeatmapData, HeatmapConfig } from "../../src/models/heatmap";
import { createHeatmapController } from "../../src/composition/heatmap.composition";
import { useHeatmap } from "../../src/hooks/heatmap.hook";

const LeafletMap = dynamic(
    () => import("../components/LeafletMap"),
    { ssr: false }
);

export default function MapComponent() {
    const [data, setData] = useState<HeatmapData>([]);
    const [config, setConfig] = useState<HeatmapConfig | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const controller = useMemo(() => createHeatmapController(), []);

    useEffect(() => {
        async function load() {
            try {
                const result = await controller.loadData();

                setData(result.data);
                setConfig(result.config);
            } catch (err) {
                console.error(err);
                setError("Failed to load data");
            } finally {
                setLoading(false);
            }
        }

        load();
    }, [controller]);

    const heatmap = useHeatmap(data, config);


    if (loading) return <p>Loading heatmap...</p>;
    if (error) return <p>{error}</p>;
    if (!config) return <p>Initializing heatmap...</p>;

    return <LeafletMap onMapReady={heatmap?.onMapReady} />;
}
"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";

import { FieldModel } from "../../src/domain/field";
import { createHeatmapController } from "../../src/composition/heatmap.composition";
import { useHeatmap } from "../../src/hooks/heatmap.hook";
import { HEATMAP_CONFIG } from "../../src/configs/heatmap.config";

const LeafletMap = dynamic(() => import("../components/LeafletMap"), {
    ssr: false,
});

const LEGEND_STOPS: { color: string; label: string }[] = [
    { color: "#9ca3af", label: "Geen" },
    { color: "#22c55e", label: "Laag" },
    { color: "#eab308", label: "Matig" },
    { color: "#f97316", label: "Hoog" },
    { color: "#ef4444", label: "Zeer hoog" },
];

type Props = { initialType?: PollenType };

export default function MapComponent() {
    const [field, setField] = useState<FieldModel | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    const controller = useMemo(() => createHeatmapController(), []);

    useEffect(() => {
        let cancelled = false;

        async function load() {
            try {
                const result = await controller.loadData();

                if (cancelled) return;

                setField(result.field);
            } catch (err) {
                console.error(err);
                setError("Failed to load data");
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        load();

        return () => {
            cancelled = true;
        };
    }, [controller]);

    const heatmap = useHeatmap(field);

    if (loading) return <p>Loading heatmap...</p>;
    if (error) return <p>{error}</p>;

    return <LeafletMap onMapReady={heatmap.onMapReady} />;
}

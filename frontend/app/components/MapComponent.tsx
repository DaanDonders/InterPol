"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";

import { HeatmapData } from "../../src/models/heatmap";
import {
    POLLEN_TYPES,
    POLLEN_TYPE_LABELS,
    PollenType,
} from "../../src/models/pollen";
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

export default function MapComponent({ initialType = "grass" }: Props) {
    const [type, setType] = useState<PollenType>(initialType);
    const [data, setData] = useState<HeatmapData>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    const controller = useMemo(() => createHeatmapController(), []);
    const config = HEATMAP_CONFIG[type];
    const { onMapReady } = useHeatmap(data, config);

    useEffect(() => {
        let cancelled = false;

        controller
            .setType(type)
            .then((heatmap) => {
                if (cancelled) return;
                setData(heatmap);
                setError(null);
            })
            .catch((err) => {
                if (cancelled) return;
                console.error(err);
                setError("Pollendata kon niet geladen worden.");
            })
            .finally(() => {
                if (cancelled) return;
                setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [controller, type, reloadKey]);

    function selectType(next: PollenType) {
        if (next === type) return;
        setLoading(true);
        setType(next);
    }

    function retry() {
        setLoading(true);
        setReloadKey((k) => k + 1);
    }

    return (
        <div className="flex flex-col gap-3">
            <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Pollensoort"
            >
                {POLLEN_TYPES.map((t) => (
                    <button
                        key={t}
                        type="button"
                        role="tab"
                        aria-selected={type === t}
                        onClick={() => selectType(t)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                            type === t
                                ? "bg-emerald-500 text-white border-emerald-500"
                                : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                        }`}
                    >
                        {POLLEN_TYPE_LABELS[t]}
                    </button>
                ))}
            </div>

            <div
                className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50"
                style={{ height: 500 }}
            >
                <LeafletMap onMapReady={onMapReady} />
                {loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/70 text-sm text-gray-600">
                        Pollendata laden…
                    </div>
                )}
                {error && !loading && (
                    <div
                        role="alert"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/90 text-sm text-red-700 px-6 text-center"
                    >
                        <p>{error}</p>
                        <button
                            type="button"
                            onClick={retry}
                            className="px-3 py-1.5 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                            Opnieuw proberen
                        </button>
                    </div>
                )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
                <span className="font-medium">Intensiteit:</span>
                {LEGEND_STOPS.map((stop) => (
                    <span key={stop.label} className="inline-flex items-center gap-1.5">
                        <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: stop.color }}
                            aria-hidden
                        />
                        {stop.label}
                    </span>
                ))}
            </div>
        </div>
    );
}

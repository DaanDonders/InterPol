"use client";

import { useEffect, useState } from "react";
import { HeatmapService } from "../../src/services/heatmapService";
import { fetchPollen } from "../../src/api/pollenApiClient";
import { HeatmapData } from "../../src/models/heatmap";

export default function MapComponent() {
    const [data, setData] = useState<HeatmapData>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const service = new HeatmapService(fetchPollen);

    useEffect(() => {
        async function load() {
            try {
                const heatmap = await service.getHeatmapData("grass");
                setData(heatmap);
            } catch (err) {
                setError("Failed to load data");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        load();
    }, []);

    if (loading) return <p>Loading heatmap...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Heatmap data loaded: {data.length} points</h2>

            {/* Debug output */}
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    );
}
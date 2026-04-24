"use client";

import { useEffect, useState } from "react";
import { HeatmapService } from "../../src/services/heatmapService";
import { HeatmapData } from "../../src/models/heatmap";
import { fetchPollen } from "../../src/api/pollenApiClient";

export default function MapComponent() {
    const [data, setData] = useState<HeatmapData>([]);
    const service = new HeatmapService(fetchPollen);

    useEffect(() => {
        async function load() {
            try {
                const heatmap = await service.getHeatmapData("grass");
                setData(heatmap);
            } catch (err) {
                console.error(err);
            }
        }

        load();
    }, []);

    return (
        <div>
            <h2>Heatmap data loaded: {data.length} points </h2>
            {/* Leaflet will go here next */}
        </div>
    );
}
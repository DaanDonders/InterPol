import { PollenResponse } from "../models/pollen";
import { FetchPollenFn } from "./pollenApi.types";

export const fetchPollen: FetchPollenFn = async (type) => {
    const res = await fetch(`http://localhost:3001/api/pollen/heatmap?type=${type}`);

    if (!res.ok) {
        throw new Error("Failed to fetch pollen data");
    }

    return res.json();
};
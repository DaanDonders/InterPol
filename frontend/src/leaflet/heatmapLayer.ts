"use client";

import { FieldModel } from "../domain/field";
import { GeoJsonMask } from "../domain/mask";
import { GeoJsonGeometry } from "../domain/mask/geoJsonMask";
import rawNetherlands from "../../public/geo/nl_polygon.json";

const netherlands = rawNetherlands as GeoJsonGeometry;
const mask = new GeoJsonMask(netherlands);

export function addCanvasFieldLayer(map: any, field: FieldModel) {
    const overlay = renderCanvasOverlay(field, field.bounds);
    overlay.addTo(map);
    return overlay;
}

// =======================
// RENDERER
// =======================

function renderCanvasOverlay(field: FieldModel, bounds: Bounds) {
    const L = (window as any).L;

    const size = 800;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Failed to get canvas context");

    const imageData = ctx.createImageData(size, size);

    // =========================
    // 1. Compute value range
    // =========================
    let min = Infinity;
    let max = -Infinity;

    const step = 10;

    for (let y = 0; y < size; y += step) {
        for (let x = 0; x < size; x += step) {
            const { lat, lng } = pixelToLatLng(x, y, size, bounds);
            const v = field.getValue(lat, lng);

            if (v < min) min = v;
            if (v > max) max = v;
        }
    }

    // =========================
    // 2. Render field
    // =========================
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {

            const { lat, lng } = pixelToLatLng(x, y, size, bounds);

            const i = (y * size + x) * 4;

            // mask check FIRST
            if (!mask.contains(lat, lng)) {
                imageData.data[i + 3] = 0;
                continue;
            }

            const value = field.getValue(lat, lng);
            const normalized = normalize(value, min, max);

            const [r, g, b] = getColor(normalized);

            imageData.data[i] = r;
            imageData.data[i + 1] = g;
            imageData.data[i + 2] = b;

            imageData.data[i + 3] = 120 + 135 * normalized;
        }
    }

    ctx.putImageData(imageData, 0, 0);

    const imageUrl = canvas.toDataURL();

    return L.imageOverlay(imageUrl, [
        [bounds.minLat, bounds.minLng],
        [bounds.maxLat, bounds.maxLng],
    ]);
}

// =======================
// Helpers
// =======================

function pixelToLatLng(x: number, y: number, size: number, bounds: Bounds) {
    return {
        lat: bounds.maxLat - (y / size) * (bounds.maxLat - bounds.minLat),
        lng: bounds.minLng + (x / size) * (bounds.maxLng - bounds.minLng),
    };
}

function normalize(value: number, min: number, max: number) {
    if (max === min) return 0.5;
    return (value - min) / (max - min);
}

function getColor(t: number): [number, number, number] {
    t = Math.max(0, Math.min(1, t));

    return [
        Math.floor(255 * t),
        Math.floor(255 * (1 - Math.abs(t - 0.5) * 2)),
        Math.floor(255 * (1 - t)),
    ];
}

type Bounds = {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
};
export function normalizeIntensity(value: number): number {
    return Math.min(value / 100, 1);
}
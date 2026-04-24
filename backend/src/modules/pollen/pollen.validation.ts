export function isValidPollenPoint(point: any): boolean {
    if (!point) return false;

    const { latitude, longitude, intensity, timestamp } = point;

    return (
        typeof latitude === "number" &&
        typeof longitude === "number" &&
        typeof intensity === "number" &&
        typeof timestamp === "string" &&
        !isNaN(latitude) &&
        !isNaN(longitude) &&
        !isNaN(intensity) &&
        latitude >= -90 && latitude <= 90 &&
        longitude >= -180 && longitude <= 180 &&
        intensity >= 0
    );
}

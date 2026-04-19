export function getCurrentTime() {
    return new Date().toISOString().slice(0, 16);
}
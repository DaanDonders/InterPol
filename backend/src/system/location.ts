//dmv can local ip wordt locatie bepaald via geoip-lite. Niet super accuraat, tijdelijke oplossing

import os from "os";

const geoip = require("geoip-lite");

// Fallback: center of the Netherlands. geoip-lite cannot resolve private IPs
// (192.168.x.x, 10.x.x.x), which is what `getLocalIp` returns in local dev.
const NL_CENTER: [number, number] = [52.1, 5.3];

export function getLocationFromIP() {
    const ip = getLocalIp();
    const lookup = ip ? geoip.lookup(ip) : null;
    return lookup?.ll ?? NL_CENTER;
}




function getLocalIp() {
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]!) {
            if (net.family === "IPv4" || !net.internal) {

                return net.address;
            }
        }
    }
    return null;
}


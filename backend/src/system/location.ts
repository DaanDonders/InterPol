//dmv can local ip wordt locatie bepaald via geoip-lite. Niet super accuraat, tijdelijke oplossing

import os from "os";

const geoip = require("geoip-lite");

export function getLocationFromIP() {
    const ip = getLocalIp();
    const { ll } = geoip.lookup(ip);//haalt longitude en lattitude op van ip locatie
    const [lat, lon] = ll;
    return ll;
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


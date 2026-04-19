// services/PollenServicesAPI.ts
const axios = require("axios");
//import { fetchWeatherApi } from "openmeteo";

const params = {
  latitude: 52.52,
  longitude: 13.41,
  hourly: ["birch_pollen", "alder_pollen", "grass_pollen", "mugwort_pollen", "olive_pollen", "ragweed_pollen"],
};


async function getPollen(lat: number, lon: number) {
  try {
    const responses = await axios.get(
      "https://air-quality-api.open-meteo.com/v1/air-quality",
      {
        params: {
          latitude: lat,
          longitude: lon,
          hourly: "alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen",
          timezone: "auto"
        }
      }
    );
    console.log(responses.config.url);
    console.log(responses.config.params);
    console.log(responses.data)
    return responses.data;
  }
  catch (error: any) {
    console.log("STATUS:", error.response?.status);
    console.log("DATA:", error.response?.data);
    console.log("PARAMS SENT:", error.config?.params);
    throw error;
  }
}
module.exports = { getPollen };



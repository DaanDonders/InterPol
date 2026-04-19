// services/PollenServicesAPI.ts
//deze class verzrogt api calls na de Externe api van Meteo. Tot 20000calls per maand zijn gratis.
//Dus voor dit project prima.
//In de documentatie https://open-meteo.com/en/docs/air-quality-api?hourly=alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen#location_and_time
//staat uitgelegd hoe je bepaalde informatie kan opvragen.
//momenteel bouwt de getPollen functie een URL, aan de hand van meegegeven coordinaten en current time. De JSON returnt pollencount van dat moment op een hardcoded locatie op inclusief metadata.
//de functie wordt aangeroepen in routes/pollenRoutes


const axios = require("axios");



async function getPollen(lat: number, lon: number, currentTime: string) {
  try {
    const responses = await axios.get(
      "https://air-quality-api.open-meteo.com/v1/air-quality",
      {
        params: {
          latitude: lat,
          longitude: lon,
          hourly: "alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen",
          timezone: "auto",
          start_hour: currentTime,
          end_hour: currentTime
        }
      }
    );
    //console.log(responses.config.url);
    //console.log(responses.config.params);
    //console.log(responses.data)
    return responses.data;
  }
  catch (error: any) {
    //console.log("STATUS:", error.response?.status);
    //console.log("DATA:", error.response?.data);
    //console.log("PARAMS SENT:", error.config?.params);
    throw error;
  }
}
module.exports = { getPollen };



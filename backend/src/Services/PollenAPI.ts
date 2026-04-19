// services/PollenServicesAPI.js
const axios = require("axios");

async function getWeather(lat: Number, lon: Number) {
  const response = await axios.get(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude: lat,
        longitude: lon,
        current_weather: true
      }
    }
  );
  return response.data;
}

module.exports = { getWeather };
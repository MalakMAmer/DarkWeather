import axios from "axios";

// Fetch weather by city name
export const getWeather = async (city) => {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return null;
  }
};

// Fetch weather by coordinates (lat, lon)

export const getWeatherByCoords = async (lat, lon) => {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (lat === undefined || lon === undefined) {
    console.error("Missing coordinates for weather request");
    return null;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching weather by coordinates:", error);
    return null;
  }
};


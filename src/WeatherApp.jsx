import { useState, useEffect } from "react";
import WeatherSearch from "./WeatherSearch";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weatherSearchData, setWeatherSearchData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(null);

  // API call
  const weatherApi = async (param) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=3860dcfa6494cc3d668ccdc47936fea9&units=metric`
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error("City not found");
      }
      setWeatherSearchData(data);
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert(error.message);
    }
    setLoading(false);
  };

  const handleSearch = () => {
    weatherApi(city);
  };

  useEffect(() => {
    weatherApi("London");
  }, []);

  useEffect(() => {
    if (weatherSearchData) {
      const dateTime = new Date(weatherSearchData.dt * 1000);
      setTime(dateTime.toLocaleTimeString());
    }
  }, [weatherSearchData]);

  return (
    <div>
      <h1>Weather App</h1>
      <WeatherSearch
        city={city}
        setCity={setCity}
        handleSearch={handleSearch}
      />
      <p>Get the latest weather updates for your location.</p>

      {loading && <p>Loading...</p>}

      {weatherSearchData && (
        <div className="weather-result">
          <h2>{weatherSearchData.name}</h2>
          <p>Temperature: {weatherSearchData.main.temp} °C</p>
          <p>Condition: {weatherSearchData.weather[0].description}</p>
        </div>
      )}
      <p>Last updated: {time}</p>
    </div>
  );
};

export default WeatherApp;

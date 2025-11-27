import React, { useEffect, useState, useRef } from "react";
import "./Weather.css";

import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

const Weather = () => {

  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);

  // Custom icon logic (Tomorrow.io has no icon codes)
  const getWeatherIcon = (values) => {
    if (values.snowIntensity > 0) return snow_icon;
    if (values.precipitationIntensity > 1) return rain_icon;
    if (values.precipitationIntensity > 0) return drizzle_icon;
    if (values.cloudCover > 70) return cloud_icon;
    return clear_icon;
  };

  const search = async (city) => {
    if (!city) {
      alert("Enter city name");
      return;
    }

    try {
      const apiKey = import.meta.env.VITE_WEATHER_API;

      const url = `https://api.tomorrow.io/v4/weather/realtime?location=${city}&apikey=${apiKey}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!data || !data.data || !data.data.values) {
        alert("City not found!");
        return;
      }

      const values = data.data.values;

      setWeatherData({
        humidity: values.humidity,
        windspeed: values.windSpeed,
        temperature: Math.floor(values.temperature),
        location: city,
        icon: getWeatherIcon(values),
      });

    } catch (err) {
      setWeatherData(false);
      console.error("Error fetching data", err);
    }
  };

  useEffect(() => {
    search("Delhi"); // default city on page load
  }, []);

  return (
    <div className="weather">
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search city..." />
        <img 
          src={search_icon} 
          alt="Search" 
          onClick={() => search(inputRef.current.value)} 
        />
      </div>

      {weatherData && (
        <>
          <img src={weatherData.icon} alt="" className="weather-icon" />
          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src={wind_icon} alt="" />
              <div>
                <p>{weatherData.windspeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;

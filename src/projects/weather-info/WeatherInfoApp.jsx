import React, { useState } from "react";
import "./WeatherInfoApp.css";

const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

function WeatherInfoApp() {
  const [city, setCity] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    if (!apiKey) {
      setError("Missing OpenWeather API key in .env file");
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      setError("");
      setWeather(null);

      const url = `${API_BASE}?q=${encodeURIComponent(
        city
      )}&appid=${apiKey}&units=metric`;
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("City not found");
        }
        throw new Error("Failed to fetch weather");
      }
      const data = await res.json();
      setWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        condition: data.weather[0].main,
        description: data.weather[0].description,
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="wi-container">
      <form onSubmit={handleSubmit} className="wi-form">
        <input
          type="text"
          placeholder="Enter city (e.g. Tiruppur)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Fetching..." : "Get Weather"}
        </button>
      </form>

      {status === "loading" && (
        <p className="wi-status wi-status-loading">Loading weather...</p>
      )}
      {status === "error" && (
        <p className="wi-status wi-status-error">{error}</p>
      )}

      {status === "success" && weather && (
        <div className="wi-result">
          <h3>{weather.city}</h3>
          <p className="wi-temp">{weather.temp}°C</p>
          <p className="wi-condition">{weather.condition}</p>
          <p className="wi-description">{weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherInfoApp;

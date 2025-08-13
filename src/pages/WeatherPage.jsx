import React, { useEffect, useState } from "react";
import "./WeatherPage.css";

const WeatherPage = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [dailyForecast, setDailyForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cropSuggestion, setCropSuggestion] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [city, setCity] = useState("");

  const apiKey = "7e045602035041e77dde2984fc69fd99";

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => {
        setError("⚠️ Location access denied.");
        setLoading(false);
      }
    );
  }, []);

  const getCurrentLocationWeather = () => {
    setError(null);
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => {
        setError("⚠️ Location access denied.");
        setLoading(false);
      }
    );
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError(null);
      setWeatherData(null);
      setDailyForecast([]);

      // Fetch current weather
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      const weatherJson = await weatherRes.json();

      if (!weatherRes.ok) {
        throw new Error(weatherJson.message || "Failed to fetch current weather.");
      }

      setWeatherData(weatherJson);
      suggestCrop(weatherJson.main.temp, weatherJson.main.humidity);
      setLastUpdated(new Date());

      // Fetch 5-day forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      const forecastJson = await forecastRes.json();

      if (!forecastRes.ok) {
        throw new Error(forecastJson.message || "Failed to fetch forecast.");
      }

      // Process forecast to get one entry per day (e.g., at 12:00:00)
      const dailyData = [];
      const map = new Map();

      forecastJson.list.forEach((item) => {
        const date = item.dt_txt.split(" ")[0];
        const time = item.dt_txt.split(" ")[1];

        // pick data around midday for daily summary
        if (time === "12:00:00" && !map.has(date)) {
          map.set(date, item);
          dailyData.push(item);
        }
      });

      setDailyForecast(dailyData);
    } catch (err) {
      setError(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async () => {
    if (!city.trim()) {
      setError("❌ Please enter a city name.");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      setWeatherData(null);
      setDailyForecast([]);

      // Fetch current weather by city name
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&units=metric&appid=${apiKey}`
      );
      const weatherJson = await weatherRes.json();

      if (!weatherRes.ok) {
        throw new Error(weatherJson.message || "City not found");
      }

      setWeatherData(weatherJson);
      suggestCrop(weatherJson.main.temp, weatherJson.main.humidity);
      setLastUpdated(new Date());

      // Fetch forecast by city name
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
          city
        )}&units=metric&appid=${apiKey}`
      );
      const forecastJson = await forecastRes.json();

      if (!forecastRes.ok) {
        throw new Error(forecastJson.message || "Failed to fetch forecast");
      }

      // Process forecast for one item per day (around midday)
      const dailyData = [];
      const map = new Map();

      forecastJson.list.forEach((item) => {
        const date = item.dt_txt.split(" ")[0];
        const time = item.dt_txt.split(" ")[1];

        if (time === "12:00:00" && !map.has(date)) {
          map.set(date, item);
          dailyData.push(item);
        }
      });

      setDailyForecast(dailyData);
    } catch (err) {
      setError(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const suggestCrop = (temp, humidity) => {
    if (temp >= 20 && temp <= 30 && humidity >= 50 && humidity <= 70) {
      setCropSuggestion("🌾 Paddy, 🌽 Maize, or 🌱 Soybean");
    } else if (temp >= 15 && temp < 25 && humidity < 60) {
      setCropSuggestion("🌾 Wheat, 🍺 Barley, or 🧆 Chickpeas");
    } else if (temp > 30 && humidity > 70) {
      setCropSuggestion("🍬 Sugarcane or 🧵 Jute");
    } else if (temp >= 25 && temp <= 35 && humidity < 50) {
      setCropSuggestion("👕 Cotton or 🌾 Sorghum (Jowar)");
    } else {
      setCropSuggestion("🔍 Please consult a local agriculture expert.");
    }
  };

  return (
    <div className="weather-container">
      <h2>🌤️ Live Weather & Crop Suggestion</h2>

      <div className="city-search">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") fetchWeatherByCity();
          }}
        />
        <button onClick={fetchWeatherByCity}>Search</button>
        <button onClick={getCurrentLocationWeather}>Use My Location</button>
      </div>

      {loading && <p className="status-msg">⏳ Fetching weather data...</p>}
      {error && <p className="status-msg error">{error}</p>}

      {!loading && !error && weatherData && (
        <>
          <div className="weather-card fade-in">
            <h3>{weatherData.name}</h3>
            <div className="weather-info">
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
                alt="weather icon"
              />
              <div className="weather-details">
                <p><strong>🌡️ Temp:</strong> {weatherData.main.temp}°C</p>
                <p><strong>💧 Humidity:</strong> {weatherData.main.humidity}%</p>
                <p><strong>📋 Condition:</strong> {weatherData.weather[0].description}</p>
                {lastUpdated && (
                  <p><strong>🕒 Last Updated:</strong> {lastUpdated.toLocaleTimeString()}</p>
                )}
              </div>
            </div>
            <div className="crop-suggestion">
              <h4>🧑‍🌾 Recommended Crop</h4>
              <p>{cropSuggestion}</p>
            </div>
          </div>

          <div className="forecast-section">
            <h4>📆 5-Day Forecast (Midday)</h4>
            <div className="forecast-grid">
              {dailyForecast.map((day, index) => (
                <div key={index} className="forecast-card">
                  <p>{new Date(day.dt * 1000).toLocaleDateString()}</p>
                  <img
                    src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                    alt="forecast icon"
                  />
                  <p>🌡️ {day.main.temp}°C</p>
                  <p>💧 {day.main.humidity}%</p>
                  <p>{day.weather[0].main}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherPage;

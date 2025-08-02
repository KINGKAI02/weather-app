import React, { useState } from "react";
import "./App.css";

const API_KEY = "b8e93daab243eb1ad5b1a0ff38150e47"; // Replace with your actual key

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const getWeather = async () => {
    if (city === "") return;
    setLoading(true);

    try {
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const currentData = await currentRes.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();

      setLoading(false);

      if (currentData.cod === 200) {
        setWeather(currentData);
        // Only keep one forecast per day (filtering 12:00 PM entries)
        const dailyForecast = forecastData.list.filter(item =>
          item.dt_txt.includes("12:00:00")
        );
        setForecast(dailyForecast);
      } else {
        alert("City not found");
      }
    } catch (err) {
      alert("Something went wrong!");
      setLoading(false);
    }
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>🌦 Weather App</h1>
      <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
        Toggle {darkMode ? "Light" : "Dark"} Mode
      </button>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {loading && <p>Loading weather...</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>{new Date().toLocaleString()}</p>
          <p>{weather.weather[0].description}</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
          <h3>{weather.main.temp}°C</h3>
          <p>Feels like: {weather.main.feels_like}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="forecast-container">
          <h2>5-Day Forecast</h2>
          <div className="forecast-list">
            {forecast.map((day, index) => (
              <div key={index} className="forecast-card">
                <p>{new Date(day.dt_txt).toDateString()}</p>
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                  alt="icon"
                />
                <p>{day.weather[0].main}</p>
                <p>{day.main.temp}°C</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

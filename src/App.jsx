import { useState } from "react";
import "./App.css";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");

  async function getWeather() {
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
    );

    const data = await response.json();

    if (data.cod === "404") {
      alert("City not found!");
      setLoading(false);
      return;
    }

    console.log(data);

    setWeather(data);
  }

  return (
    <div className="container">
      <h1> Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              getWeather();
            }
          }}
        />

        <button onClick={getWeather}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <div className="weather-card">
        {weather && (
          <>
            <h2>{weather.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="Weather Icon"
            />

            <h1>{Math.round(weather.main.temp)}°C</h1>

            <p>{weather.weather[0].description}</p>

            <div className="details">
              <div>
                <h4>Humidity</h4>
                <p>{weather.main.humidity}%</p>
              </div>

              <div>
                <h4>Wind</h4>
                <p>{weather.wind.speed} m/s</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

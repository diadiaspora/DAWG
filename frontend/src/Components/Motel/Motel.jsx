import { useEffect, useState } from "react";
import * as planService from "../../services/planService";
import "./Motel.css";

export default function Motel({ plan }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!plan?.destination) {
      setWeather(null);
      return;
    }

    // Extract country and city from the saved destination.
    // Example: 🇵🇪 Peru, Lima
    const destination = plan.destination
      .replace(/^[\u{1F1E6}-\u{1F1FF}]+\s*/u, "")
      .trim();

    const [countryName, ...cityParts] = destination.split(",");
    const city = cityParts.join(",").trim();
    const country = countryName?.trim();

    if (!city || !country) {
      setWeather(null);
      setError("Unable to identify the destination.");
      return;
    }

    let active = true;

    async function fetchWeather() {
      setLoading(true);
      setError("");
      setWeather(null);

      try {
        const result = await planService.getDestinationWeather(city, country);

        if (active) {
          setWeather(result);
        }
      } catch (err) {
        console.error("Weather fetch failed:", err);

        if (active) {
          setError("Unable to load destination weather.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      active = false;
    };
  }, [plan?.destination]);

  return (
    <div className="motel-weather">
      <h3>Destination Weather</h3>

      {loading && <p>Loading weather...</p>}

      {error && <p className="weather-error">{error}</p>}

      {weather && (
        <>
          <div className="weather-current">
            <div>
              <h4>
                {weather.location.city}, {weather.location.country}
              </h4>
              <p>{weather.current.condition}</p>
            </div>

            <div className="weather-temperature">
              <img
                src={`https:${weather.current.icon}`}
                alt={weather.current.condition}
              />
              <span>{weather.current.temperature}°</span>
            </div>
          </div>

          <div className="weather-details">
            <p>
              Feels like: <strong>{weather.current.feelsLike}°</strong>
            </p>
            <p>
              Humidity: <strong>{weather.current.humidity}%</strong>
            </p>
            <p>
              Wind: <strong>{weather.current.wind}</strong>
            </p>
          </div>

          <div className="weather-forecast">
            <h4>3-Day Forecast</h4>

            {weather.forecast?.map((day, index) => (
              <div className="weather-forecast-day" key={day.date || index}>
                <span>
                  {new Date(`${day.date}T12:00:00`).toLocaleDateString(
                    "en-US",
                    { weekday: "short" },
                  )}
                </span>

                <img src={`https:${day.icon}`} alt={day.condition} />

                <span>
                  {day.maxTemperature}° / {day.minTemperature}°
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="weather-attribution">
        Weather data by{" "}
        <a href="https://www.weatherapi.com/" target="_blank" rel="noreferrer">
          WeatherAPI.com
        </a>
      </div>
    </div>
  );
}

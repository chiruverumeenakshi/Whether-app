function WeatherApp() {
  const { useState, useEffect } = React;

  const [city, setCity] = useState("Hyderabad");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = "f8ccd1d7679638d33fc838a07be1512d"; // Replace with your OpenWeather API key

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      setError("");

      const current = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!current.ok) throw new Error("City not found");

      const currentData = await current.json();
      setWeather(currentData);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );

      const foreData = await forecastRes.json();

      const daily = foreData.list.filter(item =>
        item.dt_txt.includes("12:00:00")
      );

      setForecast(daily);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    }
  };

  return (
    <div>
      <div>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city..."
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <h2>{weather.name}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          />

          <h1>{weather.main.temp}°C</h1>
          <p>{weather.weather[0].description}</p>

          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}

      {forecast.length > 0 && (
        <>
          <h2>5-Day Forecast</h2>
          <div className="forecast">
            {forecast.map((day, i) => (
              <div key={i} className="day">
                <p>{day.dt_txt.split(" ")[0]}</p>
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                />
                <p>{day.main.temp}°C</p>
                <p>{day.weather[0].main}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<WeatherApp />);

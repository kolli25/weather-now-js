import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // NEW STATE

  // Function to format time based on API timezone
  function formatLocalTime(timezone) {
    try {
      return new Date().toLocaleString("en-US", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    } catch {
      return "Unavailable";
    }
  }

  const fetchWeather = async () => {
    try {
      setError("");
      setWeather(null);
      setLoading(true); // START LOADING

      // Step 1: Get latitude & longitude from city name
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found. Try again.");
        setLoading(false);
        return;
      }

      const { latitude, longitude, timezone, name, country } =
        geoData.results[0];

      // Step 2: Get weather data
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=${timezone}`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        country,
        temperature: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed,
        weathercode: weatherData.current_weather.weathercode,
        timezone: weatherData.timezone,
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false); // STOP LOADING
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-200 to-blue-400">
      <h1 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
        🌤️ Weather Now
      </h1>

      {/* Input & Button */}
      <div className="flex space-x-2 mb-6">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city..."
          className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={fetchWeather}
          disabled={loading} // disable while loading
          className={`px-6 py-2 rounded-lg text-white transition ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      {/* Error */}
      {error && <p className="text-red-600 font-medium">{error}</p>}

      {/* Loading Spinner */}
      {loading && (
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-white border-t-transparent mb-4"></div>
      )}

      {/* Weather Info */}
      {weather && !loading && (
        <div className="bg-white rounded-xl shadow-lg p-6 w-80 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {weather.city}, {weather.country}
          </h2>
          <p className="text-5xl font-bold text-blue-600 mb-2">
            {weather.temperature}°C
          </p>
          <p className="text-gray-700">💨 Wind: {weather.windspeed} km/h</p>
          <p className="text-gray-700 mt-2">
            🕒 Local Time: {formatLocalTime(weather.timezone)}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;

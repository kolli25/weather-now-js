export default function WeatherCard({ weather }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-80 text-center">
      <h2 className="text-xl font-bold mb-2">
        {weather.city}, {weather.country}
      </h2>
      <p className="text-2xl font-semibold">{weather.temperature}°C</p>
      <p className="text-gray-600">💨 Wind: {weather.windspeed} km/h</p>
      <p className="text-gray-600">⏱️ Time: {weather.time}</p>
    </div>
  );
}

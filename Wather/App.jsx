import { useEffect, useState, useCallback } from "react";
import useWeather from "./hooks/useWeather";
import useFavorites from "./hooks/useFavorites";
import { historyAPI } from "./services/api";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import FavoriteCities from "./components/FavoriteCities";
import SearchHistory from "./components/SearchHistory";
import ErrorState from "./components/ErrorState";

/**
 * App - קומפוננטת ראשית
 * מנהלת את כל ה-state הגלובלי ומחברת בין הקומפוננטות
 */
function App() {
  const { weather, forecast, loading, error, lastSearched, searchCity, refresh, clearError } = useWeather();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [history, setHistory] = useState([]);

  // טעינת היסטוריה ראשונית
  useEffect(() => {
    loadHistory();
  }, []);

  // רענון היסטוריה אחרי כל חיפוש מוצלח
  useEffect(() => {
    if (weather) loadHistory();
  }, [weather]);

  const loadHistory = useCallback(async () => {
    try {
      const data = await historyAPI.getAll();
      setHistory(data);
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  }, []);

  async function handleToggleFavorite(weatherData) {
    const currentlyFav = isFavorite(weatherData.city, weatherData.country);
    if (currentlyFav) {
      const fav = favorites.find(
        (f) => f.city_name.toLowerCase() === weatherData.city.toLowerCase()
      );
      if (fav) await removeFavorite(fav.id);
    } else {
      await addFavorite({
        city: weatherData.city,
        country: weatherData.country,
        lat: weatherData.lat,
        lon: weatherData.lon,
      });
    }
  }

  return (
    <div style={{ minHeight: "100vh", padding: "0 0 60px" }}>
      {/* Header */}
      <header style={{
        padding: "28px 0 24px",
        borderBottom: "1px solid var(--border)",
        marginBottom: 40,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <div>
              <h1 style={{
                fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 800,
                letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: 10
              }}>
                <span>🌤️</span>
                <span>WeatherScope</span>
              </h1>
              <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>
                Real-time weather & 5-day forecasts
              </p>
            </div>

            {weather && (
              <button onClick={refresh} disabled={loading}
                title="Refresh weather data"
                style={{
                  background: "rgba(79,142,247,0.1)", border: "1px solid rgba(79,142,247,0.3)",
                  borderRadius: 10, padding: "9px 16px", color: "var(--accent)",
                  cursor: loading ? "not-allowed" : "pointer", fontSize: 13,
                  fontFamily: "var(--font-body)", fontWeight: 500,
                  display: "flex", alignItems: "center", gap: 7,
                  opacity: loading ? 0.5 : 1, transition: "all 0.2s",
                }}>
                <span style={{ display: "inline-block", animation: loading ? "spin 1s linear infinite" : "none" }}>↻</span>
                Refresh
              </button>
            )}
          </div>

          {/* Search bar centered */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <SearchBar onSearch={searchCity} history={history} loading={loading} />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 24, alignItems: "start" }}>

          {/* Left column - main weather */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Error state */}
            {error && (
              <ErrorState
                error={error}
                onRetry={lastSearched ? refresh : null}
                onDismiss={clearError}
              />
            )}

            {/* Weather card */}
            {(weather || loading) && (
              <WeatherCard
                weather={weather}
                loading={loading}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={weather ? isFavorite(weather.city, weather.country) : false}
              />
            )}

            {/* Forecast */}
            {(forecast || loading) && (
              <ForecastList forecast={forecast} loading={loading} />
            )}

            {/* Empty state */}
            {!weather && !loading && !error && (
              <div style={{
                textAlign: "center", padding: "80px 24px",
                color: "var(--text-muted)",
              }}>
                <div style={{ fontSize: 72, marginBottom: 20, animation: "float 3s ease-in-out infinite" }}>🌍</div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 10, color: "var(--text-secondary)" }}>
                  Search any city in the world
                </h2>
                <p style={{ fontSize: 14, maxWidth: 320, margin: "0 auto" }}>
                  Get real-time weather data and 5-day forecasts powered by OpenWeather API
                </p>
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <FavoriteCities
              favorites={favorites}
              onSearch={searchCity}
              onRemove={removeFavorite}
            />
            <SearchHistory
              history={history}
              onSearch={searchCity}
              onRefresh={loadHistory}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

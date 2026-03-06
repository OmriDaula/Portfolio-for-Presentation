import { useEffect, useState, useCallback } from 'react';
import { configAPI, historyAPI } from './services/api';
import useWeather from './hooks/useWeather';
import useFavorites from './hooks/useFavorites';

import ApiKeyModal from './components/ApiKeyModal';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import FavoriteCities from './components/FavoriteCities';
import SearchHistory from './components/SearchHistory';
import ErrorState from './components/ErrorState';
import './App.css';

function App() {
    const [apiKeySet, setApiKeySet] = useState(false);
    const [checkingKey, setCheckingKey] = useState(true);

    const { weather, forecast, loading, error, lastSearched, searchCity, refresh, clearError } = useWeather();
    const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
    const [history, setHistory] = useState([]);

    // Check if API key is already configured (e.g., on HMR reload)
    useEffect(() => {
        configAPI.getStatus()
            .then(data => {
                setApiKeySet(data.configured);
                setCheckingKey(false);
            })
            .catch(() => setCheckingKey(false));
    }, []);

    // Load search history
    useEffect(() => {
        if (apiKeySet) loadHistory();
    }, [apiKeySet]);

    useEffect(() => {
        if (weather) loadHistory();
    }, [weather]);

    const loadHistory = useCallback(async () => {
        try {
            const data = await historyAPI.getAll();
            setHistory(data);
        } catch (err) {
            console.error('Failed to load history:', err);
        }
    }, []);

    const handleSetApiKey = async (key) => {
        await configAPI.setKey(key);
        setApiKeySet(true);
    };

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

    // Show loading while checking key status
    if (checkingKey) return null;

    // Show API key modal if not configured
    if (!apiKeySet) {
        return <ApiKeyModal onSubmit={handleSetApiKey} />;
    }

    return (
        <div className="app-container">
            {/* Header */}
            <header className="app-header">
                <div className="header-inner">
                    <div className="header-top">
                        <div>
                            <h1 className="app-title">
                                <span>🌤️</span>
                                <span>WeatherScope</span>
                            </h1>
                            <p className="app-subtitle">Real-time weather & 5-day forecasts</p>
                        </div>

                        {weather && (
                            <button onClick={refresh} disabled={loading} className="refresh-btn">
                                <span className={loading ? 'spin' : ''}>↻</span>
                                Refresh
                            </button>
                        )}
                    </div>

                    <div className="search-wrapper">
                        <SearchBar onSearch={searchCity} loading={loading} />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="app-main">
                <div className="main-grid">
                    {/* Left Column */}
                    <div className="main-column">
                        {error && (
                            <ErrorState
                                error={error}
                                onRetry={lastSearched ? refresh : null}
                                onDismiss={clearError}
                            />
                        )}

                        {(weather || loading) && (
                            <WeatherCard
                                weather={weather}
                                loading={loading}
                                onToggleFavorite={handleToggleFavorite}
                                isFavorite={weather ? isFavorite(weather.city, weather.country) : false}
                            />
                        )}

                        {(forecast || loading) && (
                            <ForecastList forecast={forecast} loading={loading} />
                        )}

                        {!weather && !loading && !error && (
                            <div className="empty-state">
                                <div className="empty-icon">🌍</div>
                                <h2>Search any city in the world</h2>
                                <p>Get real-time weather data and 5-day forecasts powered by OpenWeather API</p>
                            </div>
                        )}
                    </div>

                    {/* Right Sidebar */}
                    <div className="sidebar-column">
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

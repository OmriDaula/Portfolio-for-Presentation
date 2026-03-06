import { useState, useCallback } from 'react';
import { weatherAPI } from '../services/api';

export default function useWeather() {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [lastSearched, setLastSearched] = useState('');

    const searchCity = useCallback(async (city) => {
        if (!city.trim()) return;
        setLoading(true);
        setError(null);

        try {
            // Parallel fetch for weather + forecast
            const [weatherData, forecastData] = await Promise.all([
                weatherAPI.getCurrent(city),
                weatherAPI.getForecast(city),
            ]);
            setWeather(weatherData);
            setForecast(forecastData.forecast);
            setLastSearched(city);
        } catch (err) {
            const message = err.response?.data?.error || err.message || 'Something went wrong';
            setError(message);
            setWeather(null);
            setForecast(null);
        } finally {
            setLoading(false);
        }
    }, []);

    const refresh = useCallback(() => {
        if (lastSearched) searchCity(lastSearched);
    }, [lastSearched, searchCity]);

    const clearError = useCallback(() => setError(null), []);

    return { weather, forecast, loading, error, lastSearched, searchCity, refresh, clearError };
}

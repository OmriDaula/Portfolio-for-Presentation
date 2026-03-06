const axios = require('axios');
const { getCache, setCache } = require('./cacheService');

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// API key is stored in memory — set at runtime via /api/config endpoint
let API_KEY = null;

class WeatherAPIError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.name = 'WeatherAPIError';
        this.statusCode = statusCode;
    }
}

function setApiKey(key) {
    API_KEY = key;
}

function getApiKey() {
    return API_KEY;
}

/**
 * Central API caller with error handling
 */
async function fetchFromAPI(url, params = {}) {
    if (!API_KEY) {
        throw new WeatherAPIError('API key not configured. Please set it via the app.', 401);
    }

    try {
        const response = await axios.get(url, {
            params: { ...params, appid: API_KEY, units: 'metric', lang: 'en' },
            timeout: 10000,
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            const status = error.response.status;
            if (status === 401) throw new WeatherAPIError('Invalid API key', 401);
            if (status === 404) throw new WeatherAPIError('City not found', 404);
            if (status === 429) throw new WeatherAPIError('API rate limit exceeded', 429);
            throw new WeatherAPIError(`API error: ${error.response.data.message}`, status);
        }
        if (error.code === 'ECONNABORTED') {
            throw new WeatherAPIError('Request timeout - please try again', 408);
        }
        throw new WeatherAPIError('Network error - check your connection', 503);
    }
}

/**
 * Get current weather for a city
 */
async function getCurrentWeather(city) {
    const cacheKey = `current_${city.toLowerCase()}`;
    const cached = getCache(cacheKey);
    if (cached) {
        console.log(`📦 Cache hit for current weather: ${city}`);
        return { ...cached, fromCache: true };
    }

    console.log(`🌐 Fetching current weather for: ${city}`);
    const data = await fetchFromAPI(`${BASE_URL}/weather`, { q: city });

    const weatherData = {
        city: data.name,
        country: data.sys.country,
        lat: data.coord.lat,
        lon: data.coord.lon,
        temperature: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        tempMin: Math.round(data.main.temp_min),
        tempMax: Math.round(data.main.temp_max),
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: data.wind.speed,
        windDeg: data.wind.deg,
        visibility: data.visibility,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        weatherId: data.weather[0].id,
        sunrise: data.sys.sunrise,
        sunset: data.sys.sunset,
        timestamp: data.dt,
        fromCache: false,
    };

    setCache(cacheKey, weatherData);
    return weatherData;
}

/**
 * Get 5-day forecast grouped by day
 */
async function getForecast(city) {
    const cacheKey = `forecast_${city.toLowerCase()}`;
    const cached = getCache(cacheKey);
    if (cached) {
        console.log(`📦 Cache hit for forecast: ${city}`);
        return { ...cached, fromCache: true };
    }

    console.log(`🌐 Fetching forecast for: ${city}`);
    const data = await fetchFromAPI(`${BASE_URL}/forecast`, { q: city });

    const dailyMap = new Map();

    data.list.forEach((item) => {
        const date = new Date(item.dt * 1000).toISOString().split('T')[0];
        if (!dailyMap.has(date)) {
            dailyMap.set(date, {
                date,
                temps: [],
                icons: [],
                descriptions: [],
                humidity: [],
                windSpeed: [],
                weatherIds: [],
            });
        }
        const day = dailyMap.get(date);
        day.temps.push(item.main.temp);
        day.icons.push(item.weather[0].icon);
        day.descriptions.push(item.weather[0].description);
        day.humidity.push(item.main.humidity);
        day.windSpeed.push(item.wind.speed);
        day.weatherIds.push(item.weather[0].id);
    });

    const forecast = Array.from(dailyMap.values())
        .slice(0, 5)
        .map((day) => ({
            date: day.date,
            tempMin: Math.round(Math.min(...day.temps)),
            tempMax: Math.round(Math.max(...day.temps)),
            tempAvg: Math.round(day.temps.reduce((a, b) => a + b, 0) / day.temps.length),
            icon: day.icons[Math.floor(day.icons.length / 2)],
            description: day.descriptions[Math.floor(day.descriptions.length / 2)],
            humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
            windSpeed: Math.round((day.windSpeed.reduce((a, b) => a + b, 0) / day.windSpeed.length) * 10) / 10,
            weatherId: day.weatherIds[Math.floor(day.weatherIds.length / 2)],
        }));

    const result = {
        city: data.city.name,
        country: data.city.country,
        forecast,
        fromCache: false,
    };

    setCache(cacheKey, result);
    return result;
}

module.exports = { getCurrentWeather, getForecast, WeatherAPIError, setApiKey, getApiKey };

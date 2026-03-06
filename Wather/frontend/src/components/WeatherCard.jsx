import React from 'react';
import { getIconUrl, formatTime, getWindDirection, formatVisibility } from '../utils/weatherUtils';

/**
 * WeatherCard — כרטיס מזג האוויר הנוכחי
 * מציג טמפרטורה, אייקון, פרטים נוספים, ו-favorite toggle
 */
export default function WeatherCard({ weather, loading, onToggleFavorite, isFavorite }) {
    if (loading && !weather) {
        return (
            <div className="weather-card skeleton">
                <div className="skeleton-line wide" />
                <div className="skeleton-line" />
                <div className="skeleton-line narrow" />
                <div className="skeleton-line wide" />
            </div>
        );
    }

    if (!weather) return null;

    return (
        <div className="weather-card">
            <div className="weather-header">
                <div>
                    <h2 className="weather-city">
                        {weather.city}, {weather.country}
                    </h2>
                    <p className="weather-desc">{weather.description}</p>
                </div>
                <button
                    className={`fav-btn ${isFavorite ? 'is-fav' : ''}`}
                    onClick={() => onToggleFavorite(weather)}
                    title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                    {isFavorite ? '⭐' : '☆'}
                </button>
            </div>

            <div className="weather-main">
                <img
                    className="weather-icon"
                    src={getIconUrl(weather.icon, 4)}
                    alt={weather.description}
                    width={100}
                    height={100}
                />
                <span className="weather-temp">{weather.temperature}°C</span>
                <div className="weather-range">
                    <span>H: {weather.tempMax}°</span>
                    <span>L: {weather.tempMin}°</span>
                    <span className="feels-like">Feels {weather.feelsLike}°</span>
                </div>
            </div>

            <div className="weather-details">
                <div className="detail-item">
                    <span className="detail-icon">💧</span>
                    <span className="detail-label">Humidity</span>
                    <span className="detail-value">{weather.humidity}%</span>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">💨</span>
                    <span className="detail-label">Wind</span>
                    <span className="detail-value">{weather.windSpeed} m/s {getWindDirection(weather.windDeg)}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">🌡️</span>
                    <span className="detail-label">Pressure</span>
                    <span className="detail-value">{weather.pressure} hPa</span>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">👁️</span>
                    <span className="detail-label">Visibility</span>
                    <span className="detail-value">{formatVisibility(weather.visibility)}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">🌅</span>
                    <span className="detail-label">Sunrise</span>
                    <span className="detail-value">{formatTime(weather.sunrise)}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">🌇</span>
                    <span className="detail-label">Sunset</span>
                    <span className="detail-value">{formatTime(weather.sunset)}</span>
                </div>
            </div>

            {weather.fromCache && (
                <p className="cache-badge">📦 Cached data</p>
            )}
        </div>
    );
}

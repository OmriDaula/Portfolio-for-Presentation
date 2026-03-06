import React from 'react';
import { getIconUrl, formatDay } from '../utils/weatherUtils';

/**
 * ForecastList — תחזית 5 ימים
 * מציג Grid של ימים עם אייקון, טמפרטורות, ותיאור
 */
export default function ForecastList({ forecast, loading }) {
    if (loading && !forecast) {
        return (
            <div className="forecast-card">
                <h3 className="section-title">📅 5-Day Forecast</h3>
                <div className="forecast-grid">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="forecast-day skeleton">
                            <div className="skeleton-line narrow" />
                            <div className="skeleton-line" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="forecast-card">
            <h3 className="section-title">📅 5-Day Forecast</h3>
            <div className="forecast-grid">
                {forecast.map((day) => (
                    <div key={day.date} className="forecast-day">
                        <span className="forecast-day-name">{formatDay(day.date)}</span>
                        <img
                            className="forecast-icon"
                            src={getIconUrl(day.icon, 2)}
                            alt={day.description}
                            width={50}
                            height={50}
                        />
                        <div className="forecast-temps">
                            <span className="temp-high">{day.tempMax}°</span>
                            <span className="temp-low">{day.tempMin}°</span>
                        </div>
                        <span className="forecast-desc">{day.description}</span>
                        <span className="forecast-humidity">💧 {day.humidity}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

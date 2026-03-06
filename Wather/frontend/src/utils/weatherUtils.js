/**
 * Get OpenWeather icon URL (real weather images instead of emoji)
 * @param {string} iconCode - OpenWeather icon code (e.g., "01d", "10n")
 * @param {number} size - 1 = small, 2 = medium, 4 = large
 */
export function getIconUrl(iconCode, size = 2) {
    return `https://openweathermap.org/img/wn/${iconCode}@${size}x.png`;
}

/**
 * Fallback emoji icon when icon code is unavailable
 */
export function getWeatherEmoji(weatherId) {
    if (weatherId >= 200 && weatherId < 300) return '⛈️';
    if (weatherId >= 300 && weatherId < 400) return '🌧️';
    if (weatherId >= 500 && weatherId < 600) return '🌧️';
    if (weatherId >= 600 && weatherId < 700) return '❄️';
    if (weatherId >= 700 && weatherId < 800) return '🌫️';
    if (weatherId === 800) return '☀️';
    if (weatherId === 801) return '🌤️';
    if (weatherId >= 802 && weatherId <= 804) return '☁️';
    return '🌡️';
}

/**
 * Format Unix timestamp to readable time (HH:MM)
 */
export function formatTime(unixTimestamp) {
    return new Date(unixTimestamp * 1000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
    });
}

/**
 * Format date string to readable day name
 */
export function formatDay(dateStr) {
    const date = new Date(dateStr + 'T12:00:00');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

/**
 * Get wind direction label from degrees
 */
export function getWindDirection(deg) {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return dirs[Math.round(deg / 45) % 8];
}

/**
 * Format visibility to km
 */
export function formatVisibility(meters) {
    return (meters / 1000).toFixed(1) + ' km';
}

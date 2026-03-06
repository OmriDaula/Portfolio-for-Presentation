import React, { useState } from 'react';

/**
 * ApiKeyModal — מודל הזנת API key
 * מוצג בהפעלה ראשונה של האפליקציה בכל הרצה
 * ה-key נשמר בזיכרון בלבד (לא נכתב לדיסק)
 */
export default function ApiKeyModal({ onSubmit }) {
    const [key, setKey] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!key.trim()) return;

        // Basic validation — OpenWeather keys are 32 hex chars
        if (!/^[a-f0-9]{32}$/i.test(key.trim())) {
            setError('Invalid format. API key should be 32 hex characters.');
            return;
        }

        setLoading(true);
        setError('');
        try {
            await onSubmit(key.trim());
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to set API key');
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-card">
                <div className="modal-icon">🔑</div>
                <h2 className="modal-title">Welcome to WeatherScope</h2>
                <p className="modal-desc">
                    Enter your OpenWeather API key to get started.
                    <br />
                    <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="modal-link">
                        Get a free API key →
                    </a>
                </p>

                <form onSubmit={handleSubmit} className="modal-form">
                    <input
                        type="text"
                        value={key}
                        onChange={(e) => { setKey(e.target.value); setError(''); }}
                        placeholder="Paste your API key here..."
                        className="modal-input"
                        autoFocus
                        required
                    />
                    {error && <p className="modal-error">⚠️ {error}</p>}
                    <button type="submit" className="modal-btn" disabled={loading || !key.trim()}>
                        {loading ? '⏳ Connecting...' : '🚀 Start Exploring'}
                    </button>
                </form>

                <p className="modal-note">
                    Your key is stored in memory only — it won't be saved to disk.
                </p>
            </div>
        </div>
    );
}

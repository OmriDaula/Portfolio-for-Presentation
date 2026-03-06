import React from 'react';

export default function ErrorState({ error, onRetry, onDismiss }) {
    return (
        <div className="error-card">
            <div className="error-content">
                <span className="error-icon">⚠️</span>
                <p className="error-message">{error}</p>
            </div>
            <div className="error-actions">
                {onRetry && (
                    <button className="error-btn retry" onClick={onRetry}>Retry</button>
                )}
                <button className="error-btn dismiss" onClick={onDismiss}>Dismiss</button>
            </div>
        </div>
    );
}

import React from 'react';

export default function SearchHistory({ history, onSearch, onRefresh }) {
    return (
        <div className="sidebar-card">
            <h3 className="section-title">🕐 Recent Searches</h3>
            {history.length === 0 ? (
                <p className="sidebar-empty">Your search history will appear here.</p>
            ) : (
                <ul className="sidebar-list">
                    {history.slice(0, 8).map((item) => (
                        <li key={item.id} className="sidebar-item">
                            <button
                                className="sidebar-item-btn"
                                onClick={() => onSearch(item.city_name)}
                            >
                                <span>{item.city_name}</span>
                                <span className="sidebar-country">{item.country_code}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

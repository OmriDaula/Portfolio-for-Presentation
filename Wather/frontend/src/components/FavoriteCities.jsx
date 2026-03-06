import React from 'react';

export default function FavoriteCities({ favorites, onSearch, onRemove }) {
    return (
        <div className="sidebar-card">
            <h3 className="section-title">⭐ Favorites</h3>
            {favorites.length === 0 ? (
                <p className="sidebar-empty">No favorites yet. Search a city and tap ☆ to save it.</p>
            ) : (
                <ul className="sidebar-list">
                    {favorites.map((fav) => (
                        <li key={fav.id} className="sidebar-item">
                            <button
                                className="sidebar-item-btn"
                                onClick={() => onSearch(fav.city_name)}
                            >
                                <span>{fav.city_name}</span>
                                <span className="sidebar-country">{fav.country_code}</span>
                            </button>
                            <button
                                className="sidebar-remove"
                                onClick={() => onRemove(fav.id)}
                                title="Remove"
                            >
                                ✕
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

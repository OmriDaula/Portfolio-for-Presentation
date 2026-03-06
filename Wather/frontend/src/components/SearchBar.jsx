import React, { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="search-bar">
            <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search any city..."
                    className="search-input"
                    disabled={loading}
                />
                <button type="submit" className="search-btn" disabled={loading || !query.trim()}>
                    {loading ? '⏳' : 'Search'}
                </button>
            </div>
        </form>
    );
}

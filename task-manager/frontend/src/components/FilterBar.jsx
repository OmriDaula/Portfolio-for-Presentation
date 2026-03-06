import React from 'react';

const FilterBar = ({ currentFilter, onFilterChange, taskCounts }) => {
    const filters = [
        { key: '', label: 'All', count: taskCounts.all },
        { key: 'PENDING', label: 'Pending', count: taskCounts.pending },
        { key: 'COMPLETED', label: 'Completed', count: taskCounts.completed }
    ];

    return (
        <div className="filter-bar">
            {filters.map(({ key, label, count }) => (
                <button
                    key={key}
                    onClick={() => onFilterChange(key)}
                    className={`filter-btn ${currentFilter === key ? 'active' : ''}`}
                >
                    {label}
                    <span className="filter-count">{count}</span>
                </button>
            ))}
        </div>
    );
};

export default FilterBar;

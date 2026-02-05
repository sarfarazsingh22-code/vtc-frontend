import React from 'react';
import './FilterBar.css';

const FilterBar = ({ filters, categories, onFilterChange }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <input
          type="text"
          placeholder="Search notes..."
          value={filters.search}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <select
          value={filters.status}
          onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="todo">To Do</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="filter-group">
        <select
          value={filters.categoryId}
          onChange={(e) => onFilterChange({ ...filters, categoryId: e.target.value })}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {(filters.search || filters.status || filters.categoryId) && (
        <button
          className="btn btn-clear"
          onClick={() => onFilterChange({ search: '', status: '', categoryId: '' })}
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default FilterBar;

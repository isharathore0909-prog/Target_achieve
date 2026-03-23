import React from 'react';

const FilterSection = ({ filters, onFilterChange, districts, departments }) => (
    <div className="filter-section">
        <div className="filter-group">
            <label>District Filter</label>
            <select
                className="filter-select"
                value={filters.district}
                onChange={(e) => onFilterChange({ ...filters, district: e.target.value })}
            >
                <option value="All">All Districts</option>
                {districts.map((d, idx) => (
                    <option key={idx} value={d.district}>{d.district}</option>
                ))}
            </select>
        </div>

        <div className="filter-group">
            <label>Department Filter</label>
            <select
                className="filter-select"
                value={filters.department}
                onChange={(e) => onFilterChange({ ...filters, department: e.target.value })}
            >
                <option value="All">All Departments</option>
                {departments.map((dept) => (
                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                ))}
            </select>
        </div>
    </div>
);

export default FilterSection;

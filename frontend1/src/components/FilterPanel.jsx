import React from "react";

export default function FilterPanel({ filters, setFilters, search, setSearch }) {
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value || undefined }));
  };

  return (
    <div>
      <input
        placeholder="Search by Name or Phone"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={filters.CustomerRegion || ""} onChange={e => handleFilterChange("CustomerRegion", e.target.value)}>
        <option value="">All Regions</option>
        <option value="North">North</option>
        <option value="South">South</option>
      </select>

      <select value={filters.Gender || ""} onChange={e => handleFilterChange("Gender", e.target.value)}>
        <option value="">All Genders</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
    </div>
  );
}


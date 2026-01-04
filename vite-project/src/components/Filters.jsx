import React from 'react';

const Filters = ({ setSearch, setCategory, setSortOrder, categories, search, category, sortOrder }) => {
  const handleClear = () => {
    setSearch("");
    setCategory("all");
    setSortOrder("");
  };

  return (
    <div className="filters-container">
      <div className="filter-group">
        <label>Search:</label>
        <input 
          type="text" 
          value={search}
          placeholder="Search products..." 
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <label>Category:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="filter-select">
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "all" ? "All Categories" : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By:</label>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="filter-select">
          <option value="">Default</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>

      <button onClick={handleClear} className="clear-btn">
        Clear All
      </button>
    </div>
  );
};

export default Filters;
import React from 'react';

export default function ProductFilter() {
  const [filters, setFilters] = React.useState({
    category: 'all',
    priceRange: [0, 500],
    size: 'all',
    color: 'all',
    sortBy: 'newest'
  });

  const handleFilterChange = (filterName, value) => {
    setFilters({
      ...filters,
      [filterName]: value
    });
  };

  return (
    <aside className="product-filter">
      <h3>Filters</h3>
      
      <div className="filter-group">
        <label>Category</label>
        <select value={filters.category} onChange={(e) => handleFilterChange('category', e.target.value)}>
          <option value="all">All</option>
          <option value="mens">Mens</option>
          <option value="womens">Womens</option>
          <option value="accessories">Accessories</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}</label>
        <input type="range" min="0" max="500" value={filters.priceRange[1]} onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], e.target.value])} />
      </div>

      <div className="filter-group">
        <label>Size</label>
        <select value={filters.size} onChange={(e) => handleFilterChange('size', e.target.value)}>
          <option value="all">All</option>
          <option value="xs">XS</option>
          <option value="s">S</option>
          <option value="m">M</option>
          <option value="l">L</option>
          <option value="xl">XL</option>
          <option value="xxl">XXL</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Color</label>
        <select value={filters.color} onChange={(e) => handleFilterChange('color', e.target.value)}>
          <option value="all">All</option>
          <option value="black">Black</option>
          <option value="white">White</option>
          <option value="blue">Blue</option>
          <option value="red">Red</option>
          <option value="gray">Gray</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select value={filters.sortBy} onChange={(e) => handleFilterChange('sortBy', e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      <button className="apply-filters">Apply Filters</button>
    </aside>
  );
}

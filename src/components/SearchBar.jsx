import React from "react";

const SearchBar = ({ searchQuery, setSearchQuery }) => (
  <div className="search-bar">
    <input
      type="text"
      placeholder="Search products..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  </div>
);

export default SearchBar;

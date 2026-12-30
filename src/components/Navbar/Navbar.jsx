import React from 'react';
import SearchInput from '../Input/SearchInput';
import FilterButton from '../Buttons/FilterButton';
import './Navbar.css';

export default function Navbar({ 
  searchValue = '', 
  onSearch, 
  onFilterClick, 
  isFilterActive = false 
}) {
  return (
    <div className="container">
      <div className="search-filter-bar">
        <SearchInput 
          value={searchValue}
          onChange={onSearch}
          placeholder="Painting title"
        />
        <FilterButton 
          onClick={onFilterClick}
          isActive={isFilterActive}
        />
      </div>
    </div>
  );
}
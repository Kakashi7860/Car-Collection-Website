import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
  const [searchValue, setSearchValue] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleClear = () => {
    setSearchValue('');
    if (onSearch) {
      onSearch('');
    }
  };

  return (
    <div className="searchbar-wrapper">
      <div className="searchbar-container">
        <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="8" cy="8" r="6" stroke="#d4af37" strokeWidth="2"/>
          <path d="M13 13L19 19" stroke="#d4af37" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search luxury cars..."
          value={searchValue}
          onChange={handleChange}
          className="luxury-search-input"
        />
        {searchValue && (
          <button className="clear-btn" onClick={handleClear}>
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;

import React, { useState, useEffect, useRef } from 'react';
import FilterItem from './FilterItem';
import Select from '../Select/Select';
import YearInput from '../Input/YearInput';
import TextButton from '../Buttons/TextButton';
import './Filter.css';

export default function Filter({ isOpen, onClose, onApply, paintings = [] }){

  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');
  const [resetKey, setResetKey] = useState(0);
  const filterRef = useRef(null);
  const artistOptions = React.useMemo(() => {
    const artists = [...new Set(paintings.map(p => p.artist).filter(Boolean))];
    return artists.map(artist => ({ value: artist, label: artist }));
  }, [paintings]);
  
  const locationOptions = React.useMemo(() => {
    const locations = [...new Set(paintings.map(p => p.location).filter(Boolean))];
    return locations.map(location => ({ value: location, label: location }));
  }, [paintings]);

  const [selectedFilters, setSelectedFilters] = useState({
    artist: '',
    location: ''
  });

  const handleShowResults = () => {
    const appliedFilters = {
      author: selectedFilters.artist,
      location: selectedFilters.location,
      yearFrom: yearFrom,
      yearTo: yearTo
    };
    
    onApply?.(appliedFilters);
    onClose();
  };

  const handleClearAll = () => {
    setSelectedFilters({ artist: '', location: '' });
    setYearFrom('');
    setYearTo('');
    setResetKey(prev => prev + 1);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      const filterBtn = document.querySelector('.filter__btn');
      const isClickOnSelect = event.target.closest('.select-wrapper');
      const isClickOnDropdown = event.target.closest('.select-dropdown');
      const isClickOnDropdownItem = event.target.closest('.select-dropdown-item');
      
      if (isClickOnSelect || isClickOnDropdown || isClickOnDropdownItem) return;
      
      if (filterRef.current && !filterRef.current.contains(event.target) && !filterBtn?.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <div className={`filter ${isOpen ? 'active' : ''}`} ref={filterRef}>
      <div className="filter__wrapper">
        <button className="filter__cross" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M0.386207 14.8252C0.165517 15.049 0.165517 15.3846 0.386207 15.6084C0.606897 15.8322 0.937931 15.8322 1.15862 15.6084L7.88966 8.8951L14.731 15.8322C14.9517 16.0559 15.2828 16.0559 15.5034 15.8322C15.7241 15.6084 15.7241 15.2727 15.5034 15.049L8.66207 8.11189L15.8345 0.951049C16.0552 0.727273 16.0552 0.391608 15.8345 0.167832C15.6138 -0.0559441 15.2828 -0.0559441 15.0621 0.167832L7.88966 7.32867L0.937931 0.27972C0.717241 0.0559441 0.386207 0.0559441 0.165517 0.27972C-0.0551724 0.503497 -0.0551724 0.839161 0.165517 1.06294L7.22759 8.11189L0.386207 14.8252Z" fill="currentColor"/>
          </svg>
        </button>
        <div className="filter__content">
          <ul className="filter__panel">
            <FilterItem title="Artist">
              <Select 
                key={`artist-${resetKey}`}
                value={selectedFilters.artist}
                onChange={(val) => setSelectedFilters(prev => ({ ...prev, artist: val }))}
                options={artistOptions}
                placeholder="Select the artist"
                isActive={true}
              />
            </FilterItem>
            <FilterItem title="Location">
              <Select 
                key={`location-${resetKey}`}
                value={selectedFilters.location}
                onChange={(val) => setSelectedFilters(prev => ({ ...prev, location: val }))}
                options={locationOptions}
                placeholder="Select the location"
                isActive={true}
              />
            </FilterItem>
            <FilterItem title="Years">
              <div className="filter__years">
                <YearInput 
                  key={`yearFrom-${resetKey}`}
                  value={yearFrom}
                  onChange={setYearFrom}
                  placeholder="From"
                />
                <span className="filter__item-line"></span>
                <YearInput 
                  key={`yearTo-${resetKey}`}
                  value={yearTo}
                  onChange={setYearTo}
                  placeholder="To"
                />
              </div>
            </FilterItem>
          </ul>
          <div className="filter__btns">
            <TextButton onClick={handleShowResults}>Show the results</TextButton>
            <TextButton onClick={handleClearAll} isClear={true}>clear</TextButton>
          </div>
        </div>
      </div>
    </div>
  );
}
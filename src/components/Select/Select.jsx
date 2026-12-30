import React, { useState, useEffect, useRef } from 'react';
import './Select.css';

export default function Select({ 
  value = '', 
  onChange, 
  options = [], 
  placeholder = '',
  isActive = false,
  className = '',
  isClearTrigger = false
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const [filteredOptions, setFilteredOptions] = useState(options);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (isClearTrigger) {
      setInputValue('');
      onChange?.('');
    }
  }, [isClearTrigger, onChange]);

  useEffect(() => {
    if (inputValue === '') {
      setFilteredOptions(options);
    } else {
      setFilteredOptions(
        options.filter(opt => 
          opt.label.toLowerCase().includes(inputValue.toLowerCase())
        )
      );
    }
  }, [inputValue, options]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    onChange?.(val);
    setIsOpen(true);
  };

  const handleSelectOption = (opt) => {
    setInputValue(opt.label);
    onChange?.(opt.value);
    
    setTimeout(() => {
      setIsOpen(false);
    }, 100);
  };

  return (
    <div 
      className={`filter__item-input ${isActive ? 'active' : ''} ${className}`}
      ref={wrapperRef}
    >
      <div className="select-wrapper">
        <input
          type="text"
          className="filter__select"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => isActive && setIsOpen(true)}
          placeholder={placeholder}
          disabled={!isActive}
        />
        <div className="select-arrow" onClick={() => isActive && setIsOpen(!isOpen)}>
          <svg width="11" height="6" viewBox="0 0 11 6" fill="none">
            <path 
              d="M5.19629 5.25L0.00013687 2.51244e-08L10.3924 -8.834e-07L5.19629 5.25Z" 
              fill="var(--placeholder-color)"
            />
          </svg>
        </div>
      </div>

      {isOpen && isActive && (
        <div className="select-dropdown">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option, idx) => (
              <div 
                key={idx}
                className="select-dropdown-item"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelectOption(option)}
              >
                {option.label}
        </div>
      ))
    ):(
      <div className="select-dropdown-empty">
              There are no matching results for your query.
            </div>
    )}
    </div>
    )}
    </div>
  );
}
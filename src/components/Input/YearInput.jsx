import React from 'react';
import './Input.css';

export default function YearInput({
  value = '', 
  onChange, 
  placeholder = 'From', 
  min = 1900, 
  max = 2026 
}) {
  
  const handleChange = (e) => {
    let newValue = e.target.value;
    newValue = newValue.replace(/\D/g, '').slice(0, 4);
    if (newValue.length === 5) {
      const yearNum = parseInt(newValue);
      if (yearNum < min || yearNum > max) {
        return;
      }
    }
    if (onChange) onChange(newValue);
  };

  return (
    <input
      type="text"
      className="year"
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      inputMode="numeric"
      pattern="\d*"
    />
  );
}
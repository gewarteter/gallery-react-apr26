import React, { useState } from 'react';
import './Filter.css';

export default function FilterItem({title, children, isInitiallyOpen = false}){
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);
  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
  <li className="filter__item">
  <div className="filter__item-title" onClick={toggleOpen}>
    <h1>{title}</h1>
    <div className={`filter__item-btn ${isOpen ? 'active' : ''}`}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      {isOpen ? (
        <path fillRule="evenodd" clipRule="evenodd" d="M8.7 1.4H15.4C15.6 1.4 15.7 1.3 15.9 1.2C15.9 1 16 0.9 16 0.7C16 0.5 15.9 0.4 15.8 0.2C15.7 0.0999998 15.5 0 15.3 0H8.7H7.3H0.7C0.5 0 0.4 0.0999998 0.2 0.2C0.1 0.4 0 0.5 0 0.7C0 0.9 0.1 1 0.2 1.2C0.3 1.3 0.5 1.4 0.7 1.4H7.4H8.7Z" fill="currentColor"/>
      ) : (
        <path fillRule="evenodd" clipRule="evenodd" d="M8.7 7.3V0.7C8.7 0.5 8.6 0.4 8.5 0.2C8.3 0.1 8.2 0 8 0C7.8 0 7.7 0.1 7.5 0.2C7.4 0.4 7.3 0.5 7.3 0.7V7.3H0.7C0.5 7.3 0.4 7.4 0.2 7.5C0.1 7.7 0 7.8 0 8C0 8.2 0.1 8.3 0.2 8.5C0.4 8.6 0.5 8.7 0.7 8.7H7.3V15.3C7.3 15.5 7.4 15.6 7.5 15.8C7.7 15.9 7.8 16 8 16C8.2 16 8.3 15.9 8.5 15.8C8.6 15.6 8.7 15.5 8.7 15.3V8.7H15.3C15.5 8.7 15.6 8.6 15.8 8.5C15.9 8.3 16 8.2 16 8C16 7.8 15.9 7.7 15.8 7.5C15.6 7.4 15.5 7.3 15.3 7.3H8.7Z" fill="currentColor"/>
      )}
      </svg>
    </div>
  </div>
  <div className={`filter__item-input ${isOpen ? 'active' : ''}`}>
    {children}
  </div>
  </li>
  );
};
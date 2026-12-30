import React from 'react';
import './Buttons.css';

export default function TextButton({
    children, 
    onClick, 
    type = 'button',
    isClear = false,
    className = '',
    disabled = false 
    })  {
    return (
        <button
        className={`filter__btns-btn ${isClear ? 'clear' : ''} ${className}`}
        onClick={onClick}
        type={type}
        disabled={disabled}
        >
        {children}
        </button>
    );
};

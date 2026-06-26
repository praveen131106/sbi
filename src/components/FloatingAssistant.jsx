import React from 'react';
import './FloatingAssistant.css';

const FloatingAssistant = ({ onClick }) => {
  return (
    <button className="fab-assistant animate-slide-up" onClick={onClick}>
      <span className="material-symbols-rounded icon-filled">smart_toy</span>
      <div className="pulse-ring"></div>
    </button>
  );
};

export default FloatingAssistant;

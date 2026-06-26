import React from 'react';
import './Header.css';

const Header = ({ title, showBack = false, onBack, rightIcon, onRightIconClick, transparent = false }) => {
  return (
    <div className={`app-header ${transparent ? 'transparent' : 'glass-panel'}`}>
      <div className="header-left">
        {showBack && (
          <button className="icon-btn" onClick={onBack}>
            <span className="material-symbols-rounded">arrow_back_ios_new</span>
          </button>
        )}
      </div>
      
      <div className="header-title">
        <h2 className="font-semibold text-lg">{title}</h2>
      </div>
      
      <div className="header-right">
        {rightIcon && (
          <button className="icon-btn" onClick={onRightIconClick}>
            <span className="material-symbols-rounded">{rightIcon}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;

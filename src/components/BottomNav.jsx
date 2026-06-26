import React from 'react';
import './BottomNav.css';

const BottomNav = ({ currentScreen, setCurrentScreen }) => {
  const navItems = [
    { id: 'Home', icon: 'home' },
    { id: 'FinancialDashboard', icon: 'account_balance_wallet' },
    { id: 'Investments', icon: 'trending_up' },
    { id: 'Profile', icon: 'person' },
  ];

  return (
    <div className="bottom-nav glass-panel">
      {navItems.map((item) => {
        const isActive = currentScreen === item.id;
        return (
          <button 
            key={item.id} 
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setCurrentScreen(item.id)}
          >
            <span className={`material-symbols-rounded ${isActive ? 'icon-filled' : ''}`}>
              {item.icon}
            </span>
            <div className="indicator"></div>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;

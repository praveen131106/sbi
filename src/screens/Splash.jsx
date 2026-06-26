import React, { useEffect } from 'react';
import './Splash.css';

const Splash = ({ setCurrentScreen }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen('Login');
    }, 3000);
    return () => clearTimeout(timer);
  }, [setCurrentScreen]);

  return (
    <div className="splash-screen flex-col items-center justify-center">
      <div className="logo-container animate-slide-up">
        <div className="logo-icon-bg">
          <span className="material-symbols-rounded logo-icon">account_balance</span>
        </div>
        <h1 className="logo-text">SBI <span className="text-accent">SmartAgent</span></h1>
        <p className="tagline">Your Intelligent Banking Companion</p>
      </div>
      
      <div className="loader"></div>
    </div>
  );
};

export default Splash;

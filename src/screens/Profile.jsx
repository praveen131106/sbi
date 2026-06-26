import React, { useState } from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Card from '../components/Card';
import './Profile.css';

const Profile = ({ currentScreen, setCurrentScreen }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(true);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-theme', !darkMode);
  };

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Profile"
      rightIcon="edit"
    >
      <div className="profile-content animate-fade-in">
        <div className="profile-header flex-col items-center mb-6">
          <div className="profile-avatar mb-3">
            <span className="material-symbols-rounded">person</span>
          </div>
          <h2 className="text-xl font-bold">Alex Johnson</h2>
          <p className="text-sm text-secondary">Premium Customer • Member since 2018</p>
        </div>

        <Card className="profile-section mb-4">
          <div className="section-item">
            <div className="flex-row items-center gap-3">
              <span className="material-symbols-rounded text-primary">account_circle</span>
              <span className="font-medium text-sm">Personal Information</span>
            </div>
            <span className="material-symbols-rounded text-secondary text-sm">chevron_right</span>
          </div>
          <div className="section-item">
            <div className="flex-row items-center gap-3">
              <span className="material-symbols-rounded text-primary">security</span>
              <span className="font-medium text-sm">Security Settings</span>
            </div>
            <span className="material-symbols-rounded text-secondary text-sm">chevron_right</span>
          </div>
          <div className="section-item">
            <div className="flex-row items-center gap-3">
              <span className="material-symbols-rounded text-primary">language</span>
              <span className="font-medium text-sm">Language</span>
            </div>
            <div className="flex-row items-center gap-1">
              <span className="text-xs text-secondary">English</span>
              <span className="material-symbols-rounded text-secondary text-sm">chevron_right</span>
            </div>
          </div>
        </Card>

        <Card className="profile-section mb-6">
          <div className="section-item">
            <div className="flex-row items-center gap-3">
              <span className="material-symbols-rounded text-primary">dark_mode</span>
              <span className="font-medium text-sm">Dark Mode</span>
            </div>
            <div className={`toggle-switch ${darkMode ? 'active' : ''}`} onClick={toggleDarkMode}>
              <div className="toggle-thumb"></div>
            </div>
          </div>
          <div className="section-item">
            <div className="flex-row items-center gap-3">
              <span className="material-symbols-rounded text-primary">fingerprint</span>
              <span className="font-medium text-sm">Biometric Login</span>
            </div>
            <div className={`toggle-switch ${biometric ? 'active' : ''}`} onClick={() => setBiometric(!biometric)}>
              <div className="toggle-thumb"></div>
            </div>
          </div>
        </Card>

        <button 
          className="logout-btn flex-row items-center justify-center gap-2 w-full"
          onClick={() => setCurrentScreen('Splash')}
        >
          <span className="material-symbols-rounded">logout</span>
          <span className="font-bold">Log Out</span>
        </button>
      </div>
    </ScreenLayout>
  );
};

export default Profile;

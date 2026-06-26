import React, { useState } from 'react';
import Splash from './screens/Splash';
import Login from './screens/Login';
import Home from './screens/Home';
import AIChat from './screens/AIChat';
import FinancialDashboard from './screens/FinancialDashboard';
import FraudDetection from './screens/FraudDetection';
import Loans from './screens/Loans';
import Investments from './screens/Investments';
import Goals from './screens/Goals';
import VoiceBanking from './screens/VoiceBanking';
import Notifications from './screens/Notifications';
import Profile from './screens/Profile';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('Splash');

  const renderScreen = () => {
    switch(currentScreen) {
      case 'Splash': return <Splash setCurrentScreen={setCurrentScreen} />;
      case 'Login': return <Login setCurrentScreen={setCurrentScreen} />;
      case 'Home': return <Home currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'AIChat': return <AIChat currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'FinancialDashboard': return <FinancialDashboard currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'FraudDetection': return <FraudDetection currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'Loans': return <Loans currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'Investments': return <Investments currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'Goals': return <Goals currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'VoiceBanking': return <VoiceBanking currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'Notifications': return <Notifications currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      case 'Profile': return <Profile currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
      default: return <Home currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    <>
      {renderScreen()}
    </>
  );
};

export default App;

import React, { useState, useEffect } from 'react';
import ScreenLayout from '../components/ScreenLayout';
import './VoiceBanking.css';

const VoiceBanking = ({ currentScreen, setCurrentScreen }) => {
  const [transcript, setTranscript] = useState('Listening...');

  useEffect(() => {
    const timer = setTimeout(() => {
      setTranscript('Transfer $500 to John Doe');
    }, 2000);
    const timer2 = setTimeout(() => {
      setCurrentScreen('AIChat'); // Redirect back to chat after pretending to process
    }, 4000);
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, [setCurrentScreen]);

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title=""
      showBack={true}
      onBack={() => setCurrentScreen('AIChat')}
      hideNav={true}
      hideAssistant={true}
      transparentHeader={true}
      className="voice-screen-bg"
    >
      <div className="voice-content flex-col items-center justify-center">
        <h2 className="voice-transcript text-2xl font-semibold text-center mb-10">{transcript}</h2>

        <div className="mic-container animate-fade-in">
          <div className="ripple ripple-1"></div>
          <div className="ripple ripple-2"></div>
          <div className="ripple ripple-3"></div>
          
          <div className="mic-btn">
            <span className="material-symbols-rounded icon-filled text-white" style={{fontSize: '48px'}}>mic</span>
          </div>
        </div>

        <p className="text-white opacity-80 mt-10">English • Try saying "Pay my electricity bill"</p>
      </div>
    </ScreenLayout>
  );
};

export default VoiceBanking;

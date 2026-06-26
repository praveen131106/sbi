import React from 'react';
import Header from './Header';
import BottomNav from './BottomNav';
import FloatingAssistant from './FloatingAssistant';

const ScreenLayout = ({ 
  children, 
  currentScreen, 
  setCurrentScreen, 
  title, 
  showBack, 
  onBack, 
  rightIcon, 
  onRightIconClick,
  hideNav = false,
  hideAssistant = false,
  transparentHeader = false,
  className = ''
}) => {
  return (
    <div className={`screen-layout ${className}`}>
      {(title || showBack || rightIcon) && (
        <Header 
          title={title} 
          showBack={showBack} 
          onBack={onBack} 
          rightIcon={rightIcon} 
          onRightIconClick={onRightIconClick}
          transparent={transparentHeader}
        />
      )}
      
      <div className={`screen-content ${hideNav ? 'no-nav' : ''} hide-scrollbar`}>
        {children}
      </div>

      {!hideAssistant && (
        <FloatingAssistant onClick={() => setCurrentScreen('AIChat')} />
      )}

      {!hideNav && (
        <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      )}
    </div>
  );
};

export default ScreenLayout;

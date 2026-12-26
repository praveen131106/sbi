import React from 'react';
import ScreenLayout from '../components/ScreenLayout';
import './Notifications.css';

const Notifications = ({ currentScreen, setCurrentScreen }) => {
  const alerts = [
    { type: 'fraud', title: 'Suspicious Login Attempt', desc: 'Unrecognized device from Mumbai, India.', time: '2 mins ago', icon: 'gpp_maybe', color: 'red' },
    { type: 'bill', title: 'Credit Card Bill Due', desc: '₹4,500.00 due on 15th Oct. Auto-pay is OFF.', time: '1 hour ago', icon: 'receipt_long', color: 'orange' },
    { type: 'emi', title: 'Home Loan EMI Processed', desc: 'EMI of ₹18,500 successfully deducted.', time: '2 hours ago', icon: 'home_work', color: 'green' },
    { type: 'offer', title: 'Pre-approved Loan', desc: 'You are eligible for a personal loan of ₹2,50,000.', time: '1 day ago', icon: 'sell', color: 'blue' }
  ];

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Notifications"
      showBack={true}
      onBack={() => setCurrentScreen('Home')}
      rightIcon="done_all"
    >
      <div className="notifications-content animate-fade-in">
        <div className="filter-chips flex-row gap-2 mb-6 overflow-x-auto hide-scrollbar">
          {['All', 'Smart Alerts', 'Bills', 'Offers'].map((chip, i) => (
            <button key={i} className={`filter-chip ${i === 0 ? 'active' : ''}`}>{chip}</button>
          ))}
        </div>

        <div className="alerts-timeline flex-col gap-4">
          {alerts.map((alert, i) => (
            <div 
              key={i} 
              className="alert-row flex-row gap-3"
              onClick={() => alert.type === 'fraud' && setCurrentScreen('FraudDetection')}
            >
              <div className={`alert-icon-wrapper bg-${alert.color}-100 text-${alert.color}-500`}>
                <span className="material-symbols-rounded">{alert.icon}</span>
              </div>
              <div className="flex-1 border-b border-gray-100 pb-4">
                <div className="flex-row justify-between mb-1">
                  <h4 className="font-semibold text-sm">{alert.title}</h4>
                  <span className="text-xs text-secondary">{alert.time}</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">{alert.desc}</p>
                {alert.type === 'fraud' && (
                  <button className="text-red-500 text-xs font-bold mt-2">REVIEW NOW</button>
                )}
                {alert.type === 'bill' && (
                  <button className="text-primary text-xs font-bold mt-2">PAY NOW</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default Notifications;

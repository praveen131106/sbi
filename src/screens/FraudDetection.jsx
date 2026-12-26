import React from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Card from '../components/Card';
import Button from '../components/Button';
import './FraudDetection.css';

const FraudDetection = ({ currentScreen, setCurrentScreen }) => {
  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Security & Fraud"
      showBack={true}
      onBack={() => setCurrentScreen('Home')}
      hideNav={true}
    >
      <div className="fraud-content animate-slide-up">
        <div className="risk-meter-container mb-6">
          <div className="risk-meter-circle">
            <svg viewBox="0 0 36 36" className="circular-chart green">
              <path className="circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path className="circle"
                strokeDasharray="90, 100"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="risk-meter-content">
              <span className="material-symbols-rounded text-success mb-1" style={{fontSize: '32px'}}>verified_user</span>
              <span className="font-bold text-xl">Low Risk</span>
              <span className="text-xs text-secondary">Account Secure</span>
            </div>
          </div>
        </div>

        <Card className="alert-card mb-4">
          <div className="flex-row items-start gap-3">
            <div className="alert-icon bg-red-100 text-red-500">
              <span className="material-symbols-rounded">gpp_maybe</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm">Suspicious Login Attempt</h4>
              <p className="text-xs text-secondary mb-2">Unrecognized device from Mumbai, India.</p>
              <div className="flex-row gap-2">
                <Button variant="outline" className="text-xs py-1 px-3">It was me</Button>
                <Button variant="primary" className="text-xs py-1 px-3 bg-red-500 border-none">Secure Account</Button>
              </div>
            </div>
          </div>
        </Card>

        <h3 className="font-bold text-lg mb-3">Transaction Alerts</h3>
        <div className="alerts-list flex-col gap-3 mb-6">
          {[
            { id: 1, title: 'Unusual spending pattern', desc: '₹4,500.00 at an electronics store', time: '2 hours ago', icon: 'warning', color: 'orange' },
            { id: 2, title: 'International Transaction', desc: '€12.50 in Paris', time: '1 day ago', icon: 'flight', color: 'blue' }
          ].map(alert => (
            <div key={alert.id} className="alert-item flex-row items-center gap-3">
              <div className={`alert-icon-small bg-${alert.color}-100 text-${alert.color}-500`}>
                <span className="material-symbols-rounded" style={{fontSize: '18px'}}>{alert.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">{alert.title}</h4>
                <p className="text-xs text-secondary">{alert.desc}</p>
              </div>
              <span className="text-xs text-secondary">{alert.time}</span>
            </div>
          ))}
        </div>

        <Button variant="outline" fullWidth className="border-red-500 text-red-500 hover-bg-red-50">
          <span className="material-symbols-rounded">report</span>
          One-Click Report Scam
        </Button>
      </div>
    </ScreenLayout>
  );
};

export default FraudDetection;

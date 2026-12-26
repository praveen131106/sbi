import React, { useState } from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Card from '../components/Card';
import Button from '../components/Button';
import './Loans.css';

const Loans = ({ currentScreen, setCurrentScreen }) => {
  const [loanAmount, setLoanAmount] = useState(50000);
  const [tenure, setTenure] = useState(24);

  const calculateEMI = () => {
    const r = 10.5 / (12 * 100);
    const emi = loanAmount * r * Math.pow(1 + r, tenure) / (Math.pow(1 + r, tenure) - 1);
    return emi.toFixed(0);
  };

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Loans & Credit"
      showBack={true}
      onBack={() => setCurrentScreen('Home')}
    >
      <div className="loans-content animate-fade-in">
        <Card variant="gradient" className="score-card mb-6">
          <div className="flex-row items-center justify-between">
            <div>
              <p className="text-sm opacity-80 mb-1">Credit Score</p>
              <h2 className="text-4xl font-bold">784</h2>
              <p className="text-xs mt-1 text-green-300">Excellent • Top 10%</p>
            </div>
            <div className="score-ring">
              <svg viewBox="0 0 36 36" className="score-chart">
                <path className="score-bg"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="score-fill"
                  strokeDasharray="85, 100"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
            </div>
          </div>
        </Card>

        <h3 className="font-bold text-lg mb-3">Pre-approved for you</h3>
        <div className="preapproved-list flex-row gap-4 mb-6 hide-scrollbar">
          {[
            { type: 'Personal Loan', amount: 'Up to ₹2,50,000', icon: 'account_balance_wallet', color: 'blue' },
            { type: 'Car Loan', amount: 'Up to ₹8,00,000', icon: 'directions_car', color: 'orange' }
          ].map((offer, i) => (
            <Card key={i} className={`offer-card bg-${offer.color}-50`}>
              <div className={`offer-icon text-${offer.color}-500 bg-white mb-3`}>
                <span className="material-symbols-rounded">{offer.icon}</span>
              </div>
              <h4 className="font-semibold text-sm">{offer.type}</h4>
              <p className={`text-${offer.color}-500 font-bold text-lg mt-1`}>{offer.amount}</p>
              <span className="text-xs text-secondary mt-2 block">Instant approval</span>
            </Card>
          ))}
        </div>

        <h3 className="font-bold text-lg mb-3">EMI Calculator</h3>
        <Card className="calculator-card mb-6">
          <div className="calc-row mb-4">
            <div className="flex-row justify-between mb-2">
              <span className="text-sm font-semibold">Loan Amount</span>
              <span className="text-primary font-bold">${loanAmount.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="1000" max="100000" step="1000" 
              value={loanAmount} 
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="range-slider" 
            />
          </div>

          <div className="calc-row mb-6">
            <div className="flex-row justify-between mb-2">
              <span className="text-sm font-semibold">Tenure (Months)</span>
              <span className="text-primary font-bold">{tenure} Months</span>
            </div>
            <input 
              type="range" 
              min="6" max="60" step="6" 
              value={tenure} 
              onChange={(e) => setTenure(Number(e.target.value))}
              className="range-slider" 
            />
          </div>

          <div className="emi-result flex-row justify-between items-center p-3 bg-blue-50 rounded-lg mb-4">
            <span className="text-sm font-medium text-blue-800">Monthly EMI</span>
            <span className="text-xl font-bold text-blue-600">${calculateEMI()}</span>
          </div>

          <Button variant="primary" fullWidth>Apply Now</Button>
        </Card>
      </div>
    </ScreenLayout>
  );
};

export default Loans;

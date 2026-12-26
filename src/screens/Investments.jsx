import React from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Card from '../components/Card';
import './Investments.css';

const Investments = ({ currentScreen, setCurrentScreen }) => {
  const portfolio = [
    { name: 'Mutual Funds', value: '₹12,450', return: '+8.4%', icon: 'pie_chart', color: 'blue' },
    { name: 'Fixed Deposits', value: '₹8,000', return: '+6.5%', icon: 'account_balance', color: 'green' },
    { name: 'Digital Gold', value: '₹2,100', return: '+12.1%', icon: 'diamond', color: 'orange' },
    { name: 'Stocks', value: '₹4,320', return: '-1.2%', icon: 'trending_up', color: 'red', negative: true }
  ];

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Investments"
      rightIcon="search"
    >
      <div className="investments-content animate-fade-in">
        <Card variant="gradient" className="portfolio-card mb-6">
          <p className="text-sm opacity-80 mb-1">Total Portfolio Value</p>
          <div className="flex-row items-end gap-3 mb-4">
            <h2 className="text-4xl font-bold">₹26,870.00</h2>
            <div className="return-badge bg-white text-green-600 px-2 py-1 rounded text-sm font-bold flex-row items-center">
              <span className="material-symbols-rounded" style={{fontSize: '16px'}}>arrow_upward</span>
              7.2%
            </div>
          </div>

          <div className="portfolio-chart-mock">
            <svg viewBox="0 0 100 40" className="trend-line">
              <path d="M0,30 C20,30 30,10 50,20 C70,30 80,5 100,10" 
                fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </Card>

        <Card className="ai-insights-card mb-6 border-accent bg-accent-light">
          <div className="flex-row items-start gap-3">
            <div className="insight-icon bg-accent text-white">
              <span className="material-symbols-rounded">lightbulb</span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-accent-dark">AI Investment Insight</h4>
              <p className="text-xs text-secondary mt-1">Based on your risk profile, shifting 10% from Stocks to Fixed Deposits could stabilize your returns during current market volatility.</p>
            </div>
          </div>
        </Card>

        <div className="flex-row justify-between items-center mb-3">
          <h3 className="font-bold text-lg">Your Assets</h3>
          <span className="material-symbols-rounded text-secondary">filter_list</span>
        </div>

        <div className="assets-grid mb-6">
          {portfolio.map((item, i) => (
            <Card key={i} className="asset-card">
              <div className={`asset-icon bg-${item.color}-100 text-${item.color}-500 mb-3`}>
                <span className="material-symbols-rounded">{item.icon}</span>
              </div>
              <h4 className="text-sm font-semibold text-secondary">{item.name}</h4>
              <h3 className="text-lg font-bold mt-1">{item.value}</h3>
              <p className={`text-xs mt-1 font-semibold ${item.negative ? 'text-red-500' : 'text-green-500'}`}>
                {item.return}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default Investments;

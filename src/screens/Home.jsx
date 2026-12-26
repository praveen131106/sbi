import React from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Card from '../components/Card';
import './Home.css';

const Home = ({ currentScreen, setCurrentScreen }) => {
  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Dashboard"
      rightIcon="notifications"
      onRightIconClick={() => setCurrentScreen('Notifications')}
    >
      <div className="home-content animate-fade-in">
        <div className="user-greeting mb-4">
          <h2 className="text-2xl font-bold">Hello, Alex!</h2>
          <p className="text-secondary text-sm">Welcome back to SmartAgent</p>
        </div>

        <Card variant="gradient" className="balance-card mb-6">
          <div className="flex-row justify-between items-center mb-4">
            <span className="text-sm opacity-80">Total Balance</span>
            <span className="material-symbols-rounded">visibility</span>
          </div>
          <h2 className="text-4xl font-bold mb-1">₹24,562.00</h2>
          <p className="text-sm opacity-80 mb-4">+2.4% from last month</p>
          
          <div className="card-number-mock">
            <span>****</span>
            <span>****</span>
            <span>****</span>
            <span>4281</span>
          </div>
        </Card>

        <h3 className="text-lg font-bold mb-3">Quick Actions</h3>
        <div className="quick-actions-grid mb-6">
          {[
            { icon: 'send', label: 'Send', color: 'bg-blue-100 text-blue-600' },
            { icon: 'add_card', label: 'Add', color: 'bg-green-100 text-green-600' },
            { icon: 'receipt_long', label: 'Pay', color: 'bg-orange-100 text-orange-600' },
            { icon: 'more_horiz', label: 'More', color: 'bg-gray-100 text-gray-600' }
          ].map((action, i) => (
            <div key={i} className="action-item">
              <div className={`action-icon ${action.color}`}>
                <span className="material-symbols-rounded">{action.icon}</span>
              </div>
              <span className="text-xs font-medium mt-2">{action.label}</span>
            </div>
          ))}
        </div>

        <Card variant="glass" className="ai-suggestion-card mb-6" onClick={() => setCurrentScreen('AIChat')}>
          <div className="flex-row items-center gap-3">
            <div className="ai-avatar-mini">
              <span className="material-symbols-rounded">smart_toy</span>
            </div>
            <div>
              <h4 className="font-semibold text-sm">Smart Suggestion</h4>
              <p className="text-xs text-secondary">You have a ₹1,200 electricity bill due tomorrow. Pay now?</p>
            </div>
          </div>
        </Card>

        <div className="flex-row justify-between items-center mb-3">
          <h3 className="text-lg font-bold">Recent Transactions</h3>
          <span className="text-accent text-sm font-semibold">See All</span>
        </div>
        
        <div className="transactions-list flex-col gap-3">
          {[
            { name: 'Apple Store', date: 'Today, 10:42 AM', amount: '-₹4,999.00', icon: 'laptop_mac' },
            { name: 'Salary Deposit', date: 'Yesterday', amount: '+₹42,000.00', icon: 'payments', positive: true },
            { name: 'Starbucks', date: 'Yesterday', amount: '-₹280.00', icon: 'coffee' }
          ].map((tx, i) => (
            <div key={i} className="transaction-item flex-row items-center justify-between p-3 bg-white rounded-xl shadow-sm">
              <div className="flex-row items-center gap-3">
                <div className="tx-icon bg-gray-100 p-2 rounded-lg">
                  <span className="material-symbols-rounded text-primary">{tx.icon}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">{tx.name}</p>
                  <p className="text-xs text-secondary">{tx.date}</p>
                </div>
              </div>
              <span className={`font-bold text-sm ${tx.positive ? 'text-success' : ''}`}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default Home;

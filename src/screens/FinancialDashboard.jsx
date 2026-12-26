import React, { useState } from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Card from '../components/Card';
import './FinancialDashboard.css';

const FinancialDashboard = ({ currentScreen, setCurrentScreen }) => {
  const [activeTab, setActiveTab] = useState('Expenses');

  const tabs = ['Expenses', 'Savings', 'Income'];

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Financial Overview"
      showBack={false}
      rightIcon="more_vert"
    >
      <div className="finance-content animate-fade-in">
        <div className="segment-control mb-6">
          {tabs.map(tab => (
            <button 
              key={tab} 
              className={`segment-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <Card className="chart-card mb-6">
          <div className="flex-row justify-between items-center mb-4">
            <h3 className="font-semibold text-lg">{activeTab} this month</h3>
            <div className="dropdown">
              <span className="text-xs text-secondary">Monthly</span>
              <span className="material-symbols-rounded text-sm">expand_more</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-6">
            {activeTab === 'Expenses' ? '₹3,240.50' : activeTab === 'Savings' ? '₹1,400.00' : '₹6,800.00'}
          </h2>

          {/* Simple CSS Bar Chart Mock */}
          <div className="bar-chart">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
              const heights = activeTab === 'Expenses' 
                ? [40, 60, 30, 80, 50, 90, 70]
                : activeTab === 'Savings' 
                  ? [20, 30, 20, 40, 30, 50, 60]
                  : [80, 0, 0, 0, 100, 0, 0];
              const isToday = i === 3;
              return (
                <div key={day} className="bar-col">
                  <div className="bar-bg">
                    <div 
                      className={`bar-fill ${isToday ? 'active' : ''}`} 
                      style={{height: `${heights[i]}%`, animationDelay: `${i * 0.1}s`}}
                    ></div>
                  </div>
                  <span className={`bar-label ${isToday ? 'font-bold text-primary' : ''}`}>{day}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <h3 className="font-bold text-lg mb-3">Budget Categories</h3>
        <div className="budget-list flex-col gap-3">
          {[
            { name: 'Housing', spent: 1200, total: 1500, icon: 'home', color: 'bg-blue-500' },
            { name: 'Food', spent: 450, total: 600, icon: 'restaurant', color: 'bg-orange-500' },
            { name: 'Transport', spent: 180, total: 200, icon: 'directions_car', color: 'bg-green-500' },
            { name: 'Entertainment', spent: 300, total: 300, icon: 'movie', color: 'bg-red-500', alert: true }
          ].map((cat, i) => (
            <Card key={i} className="budget-item">
              <div className="flex-row items-center gap-3 mb-2">
                <div className={`budget-icon ${cat.color} text-white`}>
                  <span className="material-symbols-rounded">{cat.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex-row justify-between mb-1">
                    <span className="font-semibold text-sm">{cat.name}</span>
                    <span className="text-sm font-bold">${cat.spent} <span className="text-xs text-secondary font-normal">/ ${cat.total}</span></span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className={`progress-bar-fill ${cat.alert ? 'bg-red-500' : cat.color}`}
                      style={{width: `${Math.min((cat.spent / cat.total) * 100, 100)}%`}}
                    ></div>
                  </div>
                </div>
              </div>
              {cat.alert && (
                <p className="text-xs text-red-500 mt-2 flex-row items-center gap-1">
                  <span className="material-symbols-rounded" style={{fontSize: '14px'}}>warning</span>
                  Budget limit reached
                </p>
              )}
            </Card>
          ))}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default FinancialDashboard;

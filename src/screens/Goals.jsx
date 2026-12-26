import React from 'react';
import ScreenLayout from '../components/ScreenLayout';
import Card from '../components/Card';
import './Goals.css';

const Goals = ({ currentScreen, setCurrentScreen }) => {
  const goals = [
    { name: 'Vacation to Bali', target: 5000, saved: 3200, icon: 'flight_takeoff', color: 'blue' },
    { name: 'New Car Downpayment', target: 15000, saved: 4500, icon: 'directions_car', color: 'orange' },
    { name: 'College Education', target: 50000, saved: 12000, icon: 'school', color: 'green' },
    { name: 'Emergency Fund', target: 10000, saved: 8500, icon: 'health_and_safety', color: 'red' }
  ];

  return (
    <ScreenLayout 
      currentScreen={currentScreen} 
      setCurrentScreen={setCurrentScreen}
      title="Goal Planner"
      showBack={true}
      onBack={() => setCurrentScreen('Home')}
      rightIcon="add"
    >
      <div className="goals-content animate-fade-in">
        <div className="goals-summary mb-6 text-center">
          <p className="text-sm text-secondary mb-1">Total Saved</p>
          <h2 className="text-4xl font-bold text-primary">₹28,200.00</h2>
          <p className="text-xs text-secondary mt-1">Across 4 active goals</p>
        </div>

        <div className="goals-list flex-col gap-4 mb-6">
          {goals.map((goal, i) => {
            const progress = (goal.saved / goal.target) * 100;
            return (
              <Card key={i} className="goal-card">
                <div className="flex-row items-center gap-3 mb-3">
                  <div className={`goal-icon bg-${goal.color}-100 text-${goal.color}-500`}>
                    <span className="material-symbols-rounded">{goal.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{goal.name}</h4>
                    <p className="text-xs text-secondary">
                      ${goal.saved.toLocaleString()} <span className="opacity-50">/ ${goal.target.toLocaleString()}</span>
                    </p>
                  </div>
                  <span className="font-bold text-sm">{progress.toFixed(0)}%</span>
                </div>
                
                <div className="progress-bar-bg">
                  <div 
                    className={`progress-bar-fill bg-${goal.color}-500`}
                    style={{width: `${progress}%`}}
                  ></div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </ScreenLayout>
  );
};

export default Goals;

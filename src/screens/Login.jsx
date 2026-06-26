import React from 'react';
import Button from '../components/Button';
import './Login.css';

const Login = ({ setCurrentScreen }) => {
  const handleLogin = () => {
    setCurrentScreen('Home');
  };

  return (
    <div className="login-screen flex-col items-center justify-center p-6">
      <div className="login-header animate-slide-up">
        <span className="material-symbols-rounded logo-icon-sm text-primary">account_balance</span>
        <h1 className="text-3xl font-bold mt-4">Welcome Back</h1>
        <p className="text-secondary mt-2">Sign in to continue</p>
      </div>

      <div className="login-actions flex-col gap-4 w-full mt-10 animate-fade-in" style={{animationDelay: '0.2s'}}>
        <Button variant="primary" fullWidth onClick={handleLogin}>
          <span className="material-symbols-rounded">fingerprint</span>
          Biometric Login
        </Button>
        
        <Button variant="outline" fullWidth onClick={handleLogin}>
          <span className="material-symbols-rounded">password</span>
          OTP Login
        </Button>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <Button variant="ghost" fullWidth className="btn-social" onClick={handleLogin}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="social-icon" />
          Google Login
        </Button>

        <Button variant="ghost" fullWidth className="btn-social" onClick={handleLogin}>
          <span className="material-symbols-rounded">face</span>
          Face ID
        </Button>
      </div>
    </div>
  );
};

export default Login;

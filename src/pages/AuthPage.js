import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    const data = await userAPI.login(email, password);
    
    if (!data.user.confirmed) {
      throw new Error('Please confirm your email before logging in');
    }
    
    login(data.user);
    navigate('/dashboard');
  };

  const handleRegister = async (email, password) => {
    return await userAPI.register(email, password);
  };

  return (
    <>
      {isLogin ? (
        <LoginForm
          onSubmit={handleLogin}
          onSwitchToRegister={() => setIsLogin(false)}
        />
      ) : (
        <RegisterForm
          onSubmit={handleRegister}
          onSwitchToLogin={() => setIsLogin(true)}
        />
      )}
    </>
  );
};

export default AuthPage;

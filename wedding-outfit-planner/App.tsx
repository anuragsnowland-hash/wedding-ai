
import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { AppProvider } from './context/AppContext';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000); // Splash screen for 4 seconds

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-amber-100 text-gray-800">
        <Dashboard />
      </div>
    </AppProvider>
  );
};

export default App;

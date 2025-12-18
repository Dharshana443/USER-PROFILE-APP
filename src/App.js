import React, { useState } from 'react';
import './App.css';
import Login from './Components/comp/Login';
import Register from './Components/comp/Register';
import Profile from './Components/comp/Profile';

function App() {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'register', or 'profile'
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentView('profile');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setCurrentView('profile');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

   return (
    <div className="App">
      <header className="app-header">
        <h1>User Profile App</h1>
      </header>
      
      <main className="app-main">
        {currentView === 'login' && (
          <Login 
            switchToRegister={() => setCurrentView('register')}
            onLogin={handleLogin}
          />
        )}
        
        {currentView === 'register' && (
          <Register 
            switchToLogin={() => setCurrentView('login')}
            onRegister={handleRegister}
          />
        )}
        
        {currentView === 'profile' && user && (
          <Profile user={user} onLogout={handleLogout} />
        )}
      </main>
      
      
    </div>
  );
}

export default App;

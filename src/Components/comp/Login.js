import React, { useState } from 'react';

function Login({ switchToRegister, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { username, password });
    
    
    const userData = {
      username,
      email: `${username}@example.com`,
      joinedDate: new Date().toLocaleDateString()
    };
    
    if (onLogin) {
      onLogin(userData);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        <button type="submit" className="login-btn">Login</button>
      </form>
      
      <div className="switch-form">
        <p>Don't have an account? <span onClick={switchToRegister} className="switch-link">Register</span></p>
      </div>
    </div>
  );
}

export default Login;
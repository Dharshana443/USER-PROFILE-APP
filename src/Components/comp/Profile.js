import React from 'react';

function Profile({ user, onLogout }) {
  return (
    <div className="profile-container">
      <h2>User Profile</h2>
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar">
            {user.username?.charAt(0).toUpperCase()}
          </div>
          <h3>{user.username}</h3>
          <p className="email">{user.email}</p>
        </div>
        
        <div className="profile-details">
          <div className="detail-item">
            <span className="label">Member Since:</span>
            <span className="value">{user.joinedDate || 'December 2025'}</span>
          </div>
          <div className="detail-item">
            <span className="label">Status:</span>
            <span className="value active">Active</span>
          </div>
          <div className="detail-item">
            <span className="label">User ID:</span>
            <span className="value">{Math.random().toString(36).substr(2, 9)}</span>
          </div>
        </div>
        
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>
    </div>
  );
}

export default Profile;
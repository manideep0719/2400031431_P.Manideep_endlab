import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from './auth.js'; 

function Login() {
  const navigate = useNavigate();

  const [isSigningUp, setIsSigningUp] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');


const handleSubmit = (e) => {
    e.preventDefault();
    

    const cleanUsername = username.trim(); 
    const cleanPassword = password.trim();

    if (isSigningUp) {

    } else {

      if (cleanUsername === 'test' && cleanPassword === 'password') {
        login(() => {
          console.log(`User ${cleanUsername} logged in.`);
          navigate('/dashboard', { replace: true });
        });
      } else {
        alert("Invalid credentials. Use 'test' and 'password'.");
      }
    }
};



  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>{isSigningUp ? '📝 Sign Up' : '🔑 Sign In'}</h2>
      <p style={{ color: '#555' }}>
        {isSigningUp 
          ? 'Create a new account.' 
          : "Use 'test' and 'password' to sign in."
        }
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Username:</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        {isSigningUp && (
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Confirm Password:</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              required 
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            />
          </div>
        )}

        <button 
          type="submit" 
          style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {isSigningUp ? 'Sign Up' : 'Sign In'}
        </button>
      </form>

      <p style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
        {isSigningUp ? 'Already have an account?' : "Don't have an account?"}
        <button 
          type="button" 
          onClick={() => setIsSigningUp(!isSigningUp)} 
          style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', marginLeft: '5px' }}
        >
          {isSigningUp ? 'Sign In' : 'Sign Up'}
        </button>
      </p>
    </div>
  );
}

export default Login;
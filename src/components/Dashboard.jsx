import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from './auth.js'; 

const styles = {
  header: {
    backgroundColor: '#333',
    color: 'white',
    padding: '10px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5em',
    fontWeight: 'bold',
  },
  mainContent: {
    padding: '40px 20px',
  },
  card: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '20px',
    boxShadow: '2px 2px 5px rgba(0,0,0,0.1)',
  },
  logoutButton: {
    padding: '8px 15px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  }
};

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(() => {

      navigate('/', { replace: true });
    });
  };

  return (
    <div>

      <header style={styles.header}>
        <div style={styles.logo}> App Dashboard</div>
        <button 
          onClick={handleLogout} 
          style={styles.logoutButton}
        >
          Log Out
        </button>
      </header>

 
      <main style={styles.mainContent}>
        <h2>Welcome Back!</h2>
        <p>This is your personalized, secured dashboard content.</p>
        
     
        <div style={styles.card}>
          <h3>📊 Analytics Overview</h3>
          <p>Monthly Users: <strong>12,450</strong></p>
          <p>Active Projects: <strong>5</strong></p>
          <p style={{ color: '#007bff' }}>*Data accessible only by authenticated users.</p>
        </div>


        <div style={styles.card}>
          <h3>🛠️ Quick Actions</h3>
          <button style={{ marginRight: '10px', padding: '10px' }}>Manage Profile</button>
          <button style={{ padding: '10px' }}>View Reports</button>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
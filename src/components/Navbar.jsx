import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ userType }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user session or token here
    navigate('/');  // Redirect to login or home
  };

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', padding: '1rem 2rem',
      backgroundColor: '#2e7d32', color: 'white'
    }}>
      <h2>🌱 CropConnect</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link
          to={userType === 'farmer' ? '/farmer-dashboard' : '/dealer-dashboard'}
          style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}
        >
          {userType === 'farmer' ? 'Farmer Dashboard' : 'Dealer Dashboard'}
        </Link>
        <Link to="/farmer/orders" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
          View Orders
        </Link>
        <button onClick={handleLogout} style={{
          backgroundColor: '#f44336',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          color: 'white',
          cursor: 'pointer',
          fontWeight: 'bold',
        }}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

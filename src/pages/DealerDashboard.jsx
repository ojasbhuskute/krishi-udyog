import React from 'react';
import Navbar from '../components/Navbar';
import { FaTruck, FaHandshake, FaDollarSign, FaSeedling, FaUserCircle } from 'react-icons/fa';

const DealerDashboard = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <FaUserCircle size={50} color="#3b824d" />
        <h1 style={{ marginLeft: 15, color: '#3b824d' }}>Welcome, Dealer!</h1>
      </header>

      <section style={styles.stats}>
        <div style={styles.card}>
          <FaTruck size={40} color="#4caf50" />
          <h2>Orders</h2>
          <p>25 Pending</p>
        </div>
        <div style={styles.card}>
          <FaHandshake size={40} color="#2196f3" />
          <h2>Connections</h2>
          <p>12 Active Farmers</p>
        </div>
        <div style={styles.card}>
          <FaDollarSign size={40} color="#fbc02d" />
          <h2>Payments</h2>
          <p>$5,400 Received</p>
        </div>
        <div style={styles.card}>
          <FaSeedling size={40} color="#8bc34a" />
          <h2>New Crops</h2>
          <p>8 Listings</p>
        </div>
      </section>

      <section style={styles.infoBox}>
        <h2>Quick Actions</h2>
        <ul style={styles.actionList}>
          <li>✔️ View new crop listings</li>
          <li>✔️ Manage orders and deliveries</li>
          <li>✔️ Contact farmers directly</li>
          <li>✔️ Track payments and invoices</li>
        </ul>
      </section>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 900,
    margin: '2rem auto',
    padding: '1rem 2rem',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: '#3b824d',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '2rem',
    borderBottom: '2px solid #a4d492',
    paddingBottom: '1rem',
  },
  stats: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap',
    marginBottom: '2rem',
  },
  card: {
    flex: '1 1 200px',
    backgroundColor: '#e6f2db',
    borderRadius: 20,
    padding: '1.5rem',
    textAlign: 'center',
    boxShadow: '0 5px 15px rgba(59, 130, 77, 0.2)',
    cursor: 'default',
    transition: 'transform 0.2s',
  },
  infoBox: {
    backgroundColor: '#d6ebd7',
    borderRadius: 20,
    padding: '1.5rem 2rem',
    boxShadow: '0 4px 10px rgba(59, 130, 77, 0.1)',
  },
  actionList: {
    listStyleType: 'none',
    paddingLeft: 0,
    fontSize: '1.1rem',
    lineHeight: '1.6',
  },
};

export default DealerDashboard;

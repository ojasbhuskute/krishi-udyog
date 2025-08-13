import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { FaLeaf } from 'react-icons/fa';

const sampleData = [
  { time: '12:00', price: 130 },
  { time: '16:00', price: 132 },
  { time: '20:00', price: 129 },
  { time: '00:00', price: 128 },
  { time: '04:00', price: 131 },
  { time: '08:00', price: 132.5 },
];

const MarketTrends = () => {
  const [selectedRange, setSelectedRange] = useState('24H');

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>MARKET TRENDS</h2>
        <div style={styles.rightHeader}>
          <span style={styles.appName}>Krisiug</span>
          <button style={styles.iconBtn}><FaLeaf /></button>
        </div>
      </div>

      <h1 style={styles.price}>₹132.50 <span style={styles.change}>↑ +1.75 (1.34%)</span></h1>
      <p style={styles.status}>rain expected • price may rise</p>

      <div style={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={100}>
          <LineChart data={sampleData}>
            <XAxis dataKey="time" hide />
            <YAxis hide />
            <Tooltip />
            <Line type="monotone" dataKey="price" stroke="#2e7d32" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.rangeSelector}>
        {['1H', '24H', '7D', '1M', '1Y', 'All'].map((range) => (
          <button
            key={range}
            onClick={() => setSelectedRange(range)}
            style={selectedRange === range ? styles.activeRangeBtn : styles.rangeBtn}
          >
            {range}
          </button>
        ))}
      </div>

      <div style={styles.infoRow}>
        <div>High/Low price <strong>₹135.20 / ₹128.10</strong></div>
        <div>Opening price <strong>₹129.70</strong> • 2.340 units</div>
      </div>

      <div style={styles.grid}>
        <div>
          <strong>Current stock levels</strong>
          <p>Good availability in nearby mandis</p>
        </div>
        <div>
          <strong>Seasonal recommendations</strong>
          <p>Sow maize in the current period</p>
        </div>
        <div>
          <strong>Supply chain updates</strong>
          <p>Delays in transport</p>
        </div>
        <div>
          <strong>Subsidy status</strong>
          <p>PM-KISAN scheme ongoing</p>
        </div>
        <div>
          <strong>Expert commentary</strong>
          <p>Market demand expected to increase</p>
        </div>
        <div>
          <strong>Crop</strong>
          <p>Wheat</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '2rem auto',
    padding: '1.5rem',
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Segoe UI, sans-serif',
    color: '#2e7d32'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  rightHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  appName: {
    fontWeight: '500',
  },
  iconBtn: {
    background: '#f1f8e9',
    border: 'none',
    padding: '0.5rem',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  price: {
    fontSize: '2rem',
    marginTop: '0.5rem',
  },
  change: {
    fontSize: '1rem',
    color: '#43a047',
    marginLeft: '0.5rem'
  },
  status: {
    margin: '0.5rem 0',
    color: '#4caf50',
    fontWeight: '500'
  },
  chartWrapper: {
    margin: '1rem 0'
  },
  rangeSelector: {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'center',
    marginBottom: '1rem'
  },
  rangeBtn: {
    border: '1px solid #c8e6c9',
    background: 'white',
    padding: '0.25rem 0.5rem',
    borderRadius: '10px',
    cursor: 'pointer',
    color: '#2e7d32'
  },
  activeRangeBtn: {
    background: '#c8e6c9',
    border: 'none',
    padding: '0.25rem 0.5rem',
    borderRadius: '10px',
    color: '#2e7d32',
    fontWeight: 'bold'
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    fontSize: '0.95rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
    fontSize: '0.95rem'
  }
};

export default MarketTrends;

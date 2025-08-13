import React, { useEffect, useState } from 'react';
import { auth, db, storage } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

import { FaLeaf, FaShoppingCart, FaChartLine, FaEnvelope, FaUserCircle } from 'react-icons/fa';

const FarmerDashboard = () => {
  const [farmerName, setFarmerName] = useState('');
  const [profilePhotoUrl, setProfilePhotoUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const user = auth.currentUser;
  const uid = user?.uid;
  const navigate = useNavigate();

  useEffect(() => {
    if (!uid) return;

    const fetchFarmerData = async () => {
      try {
        const docRef = doc(db, 'users', uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setFarmerName(data.fullName || '');
          setProfilePhotoUrl(data.profilePhotoUrl || null);
        }
      } catch (err) {
        console.error('Error fetching farmer data:', err);
      }
    };

    fetchFarmerData();
  }, [uid]);

  const handleFileChange = async (event) => {
    setError(null);
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setUploading(true);

    try {
      const safeFileName = file.name.replace(/\s+/g, '_').replace(/[^\w.-]/g, '');
      const storageRef = ref(storage, `profilePhotos/${uid}/${safeFileName}`);

      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);

      const userDocRef = doc(db, 'users', uid);
      await updateDoc(userDocRef, { profilePhotoUrl: downloadURL });

      setProfilePhotoUrl(downloadURL);
    } catch (uploadError) {
      console.error('Upload failed:', uploadError);
      setError('Failed to upload photo. Try again.');
    }

    setUploading(false);
  };

  if (!user) {
    return <p>Please login to access your dashboard.</p>;
  }

  return (
    <div style={styles.container}>
      <Navbar />

      <header style={styles.header}>
        {profilePhotoUrl ? (
          <img
            src={profilePhotoUrl}
            alt="Profile"
            style={styles.profileImage}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = ''; // fallback image
            }}
          />
        ) : (
          <FaUserCircle size={50} color="#2e7d32" />
        )}
        <h1 style={{ marginLeft: 15, color: '#2e7d32' }}>
          {farmerName ? `Welcome, ${farmerName}!` : 'Welcome, Farmer!'}
        </h1>
      </header>

      <div style={{ marginBottom: '1.5rem' }}>
        <label
          htmlFor="profile-photo-upload"
          style={{ cursor: 'pointer', color: '#2e7d32', fontWeight: 'bold' }}
        >
          {uploading ? 'Uploading...' : 'Upload/Change Profile Photo'}
        </label>
        <input
          id="profile-photo-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          disabled={uploading}
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>

      <section style={styles.stats}>
        <div style={styles.card} onClick={() => navigate('/your-crops')}>
          <FaLeaf size={40} color="#4caf50" />
          <h2>Your Crops</h2>
          <p>View and manage your crop listings</p>
        </div>
        <div style={styles.card} onClick={() => navigate('/orders')}>
          <FaShoppingCart size={40} color="#388e3c" />
          <h2>Orders</h2>
          <p>Check orders from dealers</p>
        </div>
        <div style={styles.card} onClick={() => navigate('/market')}>
          <FaChartLine size={40} color="#81c784" />
          <h2>Market Trends</h2>
          <p>See latest crop prices</p>
        </div>
        <div style={styles.card} onClick={() => navigate('/messages')}>
          <FaEnvelope size={40} color="#66bb6a" />
          <h2>Messages</h2>
          <p>Communicate with dealers</p>
        </div>
      </section>

      <section style={styles.infoBox}>
        <h2>Quick Tips</h2>
        <ul style={styles.actionList}>
          <li>🌾 Update your crop listings regularly</li>
          <li>💬 Respond quickly to buyer messages</li>
          <li>📈 Check market trends for best pricing</li>
          <li>📅 Prepare for upcoming orders and deliveries</li>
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
    color: '#2e7d32',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '2rem',
    borderBottom: '2px solid #a5d6a7',
    paddingBottom: '1rem',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: '50%',
    objectFit: 'cover',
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
    backgroundColor: '#e8f5e9',
    borderRadius: 20,
    padding: '1.5rem',
    textAlign: 'center',
    boxShadow: '0 5px 15px rgba(46, 125, 50, 0.2)',
    cursor: 'pointer',
    transition: 'transform 0.2s ease-in-out',
  },
  infoBox: {
    backgroundColor: '#c8e6c9',
    borderRadius: 20,
    padding: '1.5rem 2rem',
    boxShadow: '0 4px 10px rgba(46, 125, 50, 0.1)',
  },
  actionList: {
    listStyleType: 'none',
    paddingLeft: 0,
    fontSize: '1.1rem',
    lineHeight: '1.6',
  },
};

export default FarmerDashboard;

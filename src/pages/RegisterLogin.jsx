import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import './RegisterLogin.css';

function RegisterLogin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('farmer');
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    location: '',
    password: '',
    loginMobile: '',
    loginPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setErrors({});
    setLoginError('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateRegister = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile number is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    return newErrors;
  };

  const validateLogin = () => {
    const newErrors = {};
    if (!formData.loginMobile.trim()) newErrors.loginMobile = 'Mobile number is required';
    if (!formData.loginPassword.trim()) newErrors.loginPassword = 'Password is required';
    return newErrors;
  };

const handleRegisterSubmit = async (e) => {
  e.preventDefault();
  const newErrors = validateRegister();
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  try {
    const fakeEmail = `${formData.mobile}@cropconnect.com`;
    const password = formData.password;

    // Create user with fake email
    const userCredential = await createUserWithEmailAndPassword(auth, fakeEmail, password);
    const user = userCredential.user;

    // Store extra user details in Firestore
    await setDoc(doc(db, "users", user.uid), {
      fullName: formData.fullName,
      mobile: formData.mobile,
      location: formData.location,
      email: fakeEmail,
      role: activeTab, // 'farmer' or 'dealer'
    });

    alert("Registration successful! You can now log in.");
    setFormData({
      fullName: '',
      mobile: '',
      location: '',
      password: '',
      loginMobile: '',
      loginPassword: '',
    });
    setActiveTab('login');
  } catch (error) {
    if (error.code === "auth/email-already-in-use") {
      alert("This mobile number is already registered. Please log in instead.");
    } else {
      alert("Registration failed: " + error.message);
    }
    console.error(error);
  }
};

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateLogin();
    if (Object.keys(newErrors).length === 0) {
      try {
        const email = `${formData.loginMobile}@cropconnect.com`;
        const userCredential = await signInWithEmailAndPassword(auth, email, formData.loginPassword);

        // Get user role from Firestore
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        const userData = userDoc.data();

        if (userData.role === 'farmer') navigate('/farmer-dashboard');
        else if (userData.role === 'dealer') navigate('/dealer-dashboard');
      } catch (error) {
        console.error(error);
        setLoginError('Invalid mobile number or password');
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="register-login-container">
      <div className="card">
        <h1 className="logo">🌱 CropConnect</h1>
        <div className="tabs">
          <button className={activeTab === 'farmer' ? 'active' : ''} onClick={() => handleTabClick('farmer')}>Register Farmer</button>
          <button className={activeTab === 'dealer' ? 'active' : ''} onClick={() => handleTabClick('dealer')}>Register Dealer</button>
          <button className={activeTab === 'login' ? 'active' : ''} onClick={() => handleTabClick('login')}>Login</button>
        </div>

        {activeTab !== 'login' && (
          <form className="form" onSubmit={handleRegisterSubmit}>
            <div className="input-group"><span className="icon">👤</span>
              <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} />
            </div>
            {errors.fullName && <p className="error">{errors.fullName}</p>}

            <div className="input-group"><span className="icon">📞</span>
              <input type="tel" name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} />
            </div>
            {errors.mobile && <p className="error">{errors.mobile}</p>}

            <div className="input-group"><span className="icon">📍</span>
              <input type="text" name="location" placeholder="Village / Location" value={formData.location} onChange={handleChange} />
            </div>
            {errors.location && <p className="error">{errors.location}</p>}

            <div className="input-group"><span className="icon">🔒</span>
              <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />
            </div>
            {errors.password && <p className="error">{errors.password}</p>}

            <button type="submit" className="submit-btn">Register as {activeTab}</button>
          </form>
        )}

        {activeTab === 'login' && (
          <form className="form" onSubmit={handleLoginSubmit}>
            <div className="input-group"><span className="icon">📞</span>
              <input type="tel" name="loginMobile" placeholder="Mobile Number" value={formData.loginMobile} onChange={handleChange} />
            </div>
            {errors.loginMobile && <p className="error">{errors.loginMobile}</p>}

            <div className="input-group"><span className="icon">🔒</span>
              <input type="password" name="loginPassword" placeholder="Password" value={formData.loginPassword} onChange={handleChange} />
            </div>
            {errors.loginPassword && <p className="error">{errors.loginPassword}</p>}
            {loginError && <p className="error">{loginError}</p>}

            <button type="submit" className="submit-btn">Login</button>
          </form>
        )}

        <p className="terms-text">
          By registering or logging in, you agree to our <a href="#" className="terms-link">Terms & Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}

export default RegisterLogin;

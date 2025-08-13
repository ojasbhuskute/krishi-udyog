// src/pages/Home.jsx
import './Home.css';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import {
  FaLeaf, FaHandshake, FaComments, FaChartLine, FaGlobe,
  FaShieldAlt, FaMobileAlt, FaTruck, FaSeedling
} from 'react-icons/fa';
import logo from '../assets/krishi-logo.png'; // Logo path

const testimonials = [
  {
    name: "Ramesh Kumar",
    role: "Farmer",
    message: "Krishi Udyog helped me get the best price for my wheat. No middlemen, no hassle!",
  },
  {
    name: "Sunita Devi",
    role: "Dealer",
    message: "Easy to browse crops and connect directly. It saved me a lot of time and money.",
  },
  {
    name: "Anil Sharma",
    role: "Farmer",
    message: "The chat feature makes negotiation simple and transparent. Highly recommend!",
  },
];

function Home() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <>
      <header>
  <div className="logo">
    <img src={logo} alt="Krishi Udyog Logo" className="logo-img" />
    <span className="logo-text">Krishi Udyog</span>
  </div>
  <nav>
    <Link to="/" className="nav-link">Home</Link>
    <Link to="/weather" className="nav-link">Weather</Link> {/* Weather Button */}
    <Link to="/register" className="nav-link btn-primary">Register</Link>
  </nav>
</header>


      <main className="container">
        <section className="hero">
          <div className="hero-text">
            <h1>Empowering Farmers, Connecting Dealers</h1>
            <p>
              Sell your crops directly to trusted buyers with Krishi Udyog — simple, transparent, and profitable.
            </p>
            <Link to="/register">
              <button className="btn-primary btn-lg">Get Started</button>
            </Link>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80" alt="Farmers and crops" />
          </div>
        </section>

        <section className="how-it-works">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <FaLeaf className="icon" />
              <h3>Farmers List Crops</h3>
              <p>Easily upload crop details — price, quantity, and quality.</p>
            </div>
            <div className="step">
              <FaHandshake className="icon" />
              <h3>Dealers Connect</h3>
              <p>Browse listings and directly connect with farmers.</p>
            </div>
            <div className="step">
              <FaComments className="icon" />
              <h3>Negotiate & Finalize</h3>
              <p>Chat and close deals transparently, no middlemen.</p>
            </div>
          </div>
        </section>

        <section className="features">
          <h2>Features That Make Us Stand Out</h2>
          <div className="features-list">
            <div className="feature-item">
              <FaChartLine className="icon" />
              <h4>Best Market Prices</h4>
              <p>Our platform ensures you get the best crop prices directly.</p>
            </div>
            <div className="feature-item">
              <FaGlobe className="icon" />
              <h4>Wider Reach</h4>
              <p>Expand your market beyond local areas and reach dealers nationwide.</p>
            </div>
            <div className="feature-item">
              <FaSeedling className="icon" />
              <h4>Crop Quality Insights</h4>
              <p>Provide detailed info about crop quality for better deals.</p>
            </div>
            <div className="feature-item">
              <FaTruck className="icon" />
              <h4>Reliable Logistics</h4>
              <p>Connect with trusted logistics partners to deliver your crops safely.</p>
            </div>
            <div className="feature-item">
              <FaShieldAlt className="icon" />
              <h4>Secure & Transparent</h4>
              <p>All transactions are secure with full transparency between parties.</p>
            </div>
            <div className="feature-item">
              <FaMobileAlt className="icon" />
              <h4>Mobile Friendly</h4>
              <p>Use our platform on any device with a smooth experience.</p>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <h2>What Our Users Say</h2>
          <Slider {...sliderSettings}>
            {testimonials.map(({ name, role, message }, idx) => (
              <div key={idx} className="testimonial-card">
                <p className="message">“{message}”</p>
                <p className="user-name">{name}</p>
                <p className="user-role">{role}</p>
              </div>
            ))}
          </Slider>
        </section>

        <section className="cta-section">
          <h2>Ready to join Krishi Udyog?</h2>
          <p>Start selling or buying crops directly and maximize your profits today.</p>
          <Link to="/register">
            <button className="btn-primary btn-lg">Join Now</button>
          </Link>
        </section>
      </main>

      <footer>
        <p>© 2025 Krishi Udyog | Contact: <a href="mailto:krishi@udyog.com">krishi@udyog.com</a></p>
      </footer>
    </>
  );
}

export default Home;

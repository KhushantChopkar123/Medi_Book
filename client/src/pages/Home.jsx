
import { Link } from "react-router-dom";
import "./Home.css";
import doctorImage from "../assets/doctor.png";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <span className="hero-tag">
            YOUR HEALTH, OUR PRIORITY
          </span>

          <h1>
            Find the Right Doctor,
            <br />
            at the <span>Right Time.</span>
          </h1>

          <p>
            Book appointments with trusted doctors easily
            and conveniently. Your health is our priority.
          </p>

          <div className="hero-buttons">
            <Link to="/doctors" className="primary-btn">
              Find Doctors <span>→</span>
            </Link>

            <Link to="/register" className="secondary-btn">
              Create Account
            </Link>
          </div>
        </div>

        {/* Doctor Image */}
        <div className="hero-image-area">
          <img
            src={doctorImage}
            alt="Professional doctor"
            className="hero-doctor-image"
          />
        </div>

        <div className="hero-decoration hero-decoration-one"></div>
        <div className="hero-decoration hero-decoration-two"></div>

      </section>

      {/* Why Choose MediBook */}
      <section className="home-section">

        <div className="section-heading">
          <span className="section-line"></span>
          <h2 className="section-title">Why Choose MediBook?</h2>
          <span className="section-line"></span>
        </div>

        <p className="section-description">
          Making healthcare appointments simple and convenient.
        </p>

        <div className="card-container">

          <div className="home-card">
            <div className="feature-icon blue-icon">▦</div>
            <div>
              <h3>Easy Booking</h3>
              <p>
                Book doctor appointments with just a few clicks.
              </p>
            </div>
          </div>

          <div className="home-card">
            <div className="feature-icon green-icon">⌕</div>
            <div>
              <h3>Find Doctors</h3>
              <p>
                Search doctors based on their specialization.
              </p>
            </div>
          </div>

          <div className="home-card">
            <div className="feature-icon purple-icon">✓</div>
            <div>
              <h3>Manage Appointments</h3>
              <p>
                View and manage your appointments easily.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Popular Specializations */}
      <section className="home-section specialization-section">

        <div className="section-heading">
          <span className="section-line"></span>
          <h2 className="section-title">
            Popular Specializations
          </h2>
          <span className="section-line"></span>
        </div>

        <p className="section-description">
          Explore doctors from different medical departments.
        </p>

        <div className="card-container">

          <div className="specialization-card">
            <div className="specialization-icon heart-icon">♥</div>
            <h3>Cardiologist</h3>
            <span className="specialization-arrow">›</span>
          </div>

          <div className="specialization-card">
            <div className="specialization-icon skin-icon">✚</div>
            <h3>Dermatologist</h3>
            <span className="specialization-arrow">›</span>
          </div>

          <div className="specialization-card">
            <div className="specialization-icon dental-icon">✧</div>
            <h3>Dentist</h3>
            <span className="specialization-arrow">›</span>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>MediBook</h3>
        <p>
          Making healthcare appointments simple and convenient.
        </p>
        <p className="copyright">
          © 2026 MediBook. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;

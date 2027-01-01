

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Doctors.css";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch("https://medi-book-x63y.onrender.com/api/doctors");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch doctors.");
        }

        setDoctors(data.doctors);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(search.toLowerCase())
  );

  const handleDashboard = () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user) {
      navigate("/");
      return;
    }

    if (user.role === "patient") {
      navigate("/patient/dashboard");
    } else if (user.role === "doctor") {
      navigate("/doctor/dashboard");
    } else if (user.role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/");
    }
  };

  const handleBooking = (doctorId) => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || !user) {
      navigate("/login");
      return;
    }

    if (user.role !== "patient") {
      alert("Only patients can book appointments.");
      return;
    }

    navigate(`/book-appointment/${doctorId}`);
  };

  return (
    <div className="doctors-page">

      <div className="doctors-container">

        {/* Back Button */}
        <button
          onClick={handleDashboard}
          className="back-dashboard-btn"
        >
          ← Back to Dashboard
        </button>

        {/* Page Header */}
        <div className="doctors-header">
          <span className="doctors-tag">MEDIBOOK HEALTHCARE</span>

          <h1>
            Find Your <span>Doctor</span>
          </h1>

          <p>
            Choose the right doctor and take the first step
            towards better healthcare.
          </p>
        </div>

        {/* Search Section */}
        <div className="doctor-search-section">
          <div className="search-box">
            <span className="search-icon">⌕</span>

            <input
              type="text"
              className="doctor-search"
              placeholder="Search by doctor name or specialization..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch("")}
                type="button"
              >
                ✕
              </button>
            )}
          </div>

          {!loading && !error && (
            <p className="doctor-count">
              Showing <strong>{filteredDoctors.length}</strong> of{" "}
              <strong>{doctors.length}</strong> doctors
            </p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="doctors-message">
            <div className="loading-spinner"></div>
            <p>Finding the best doctors for you...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="doctors-error">
            {error}
          </div>
        )}

        {/* Doctor Cards */}
        {!loading && !error && (
          <div className="doctors-grid">

            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor) => (
                <div className="doctor-card" key={doctor.id}>

                  {/* Card Top */}
                  <div className="doctor-card-top">

                    <div className="doctor-avatar">
                      {doctor.name.charAt(0).toUpperCase()}
                    </div>

                    <span className="doctor-available-badge">
                      <span className="available-dot"></span>
                      Available
                    </span>

                  </div>

                  {/* Doctor Information */}
                  <div className="doctor-info">

                    <h3>{doctor.name}</h3>

                    <span className="doctor-specialization">
                      {doctor.specialization}
                    </span>

                  </div>

                  {/* Doctor Details */}
                  <div className="doctor-details">

                    <div className="doctor-detail-row">
                      <span className="detail-icon">✚</span>
                      <div>
                        <small>Experience</small>
                        <p>{doctor.experience} Years</p>
                      </div>
                    </div>

                    <div className="doctor-detail-row">
                      <span className="detail-icon">₹</span>
                      <div>
                        <small>Consultation Fees</small>
                        <p>₹{doctor.fees}</p>
                      </div>
                    </div>

                  </div>

                  {/* Available Days */}
                  <div className="doctor-days">
                    <small>Available Days</small>
                    <p>{doctor.availableDays.join(", ")}</p>
                  </div>

                  {/* Booking Button */}
                  <button
                    onClick={() => handleBooking(doctor.id)}
                    className="book-appointment-btn"
                  >
                    Book Appointment <span>→</span>
                  </button>

                </div>
              ))
            ) : (
              <div className="no-doctors">
                <div className="no-doctors-icon">⌕</div>
                <h3>No Doctors Found</h3>
                <p>
                  Try searching with another doctor name or specialization.
                </p>
                <button onClick={() => setSearch("")}>
                  Clear Search
                </button>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default Doctors;

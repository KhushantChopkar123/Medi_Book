
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./PatientDashboard.css";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://medi-book-x63y.onrender.com/api/appointments/my",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (response.ok) {
          setAppointments(data.appointments);
        }
      } catch (error) {
        console.error("Failed to fetch appointments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const totalAppointments = appointments.length;

  const pendingAppointments = appointments.filter(
    (item) => item.status === "pending"
  ).length;

  const confirmedAppointments = appointments.filter(
    (item) => item.status === "confirmed"
  ).length;

  return (
    <div className="patient-dashboard">

      <div className="patient-dashboard-container">

        {/* Welcome Section */}
        <div className="patient-dashboard-header">
          <div>
            <span className="dashboard-tag">
              PATIENT DASHBOARD
            </span>

            <h1>
              Welcome back, <span>{user?.name || "Patient"}!</span>
            </h1>

            <p>
              Manage your healthcare appointments easily from one place.
            </p>
          </div>

          <div className="welcome-icon">
            ♥
          </div>
        </div>

        {/* Statistics */}
        <div className="patient-stats">

          <div className="patient-stat-card total-card">
            <div className="stat-card-top">
              <div className="stat-icon total-icon">▦</div>
              <span className="stat-label">OVERVIEW</span>
            </div>

            <h3>Total Appointments</h3>

            <h2>{loading ? "..." : totalAppointments}</h2>

            <p>Your overall appointments</p>
          </div>

          <div className="patient-stat-card pending-card">
            <div className="stat-card-top">
              <div className="stat-icon pending-icon">◷</div>
              <span className="stat-label">WAITING</span>
            </div>

            <h3>Pending Appointments</h3>

            <h2>{loading ? "..." : pendingAppointments}</h2>

            <p>Appointments awaiting confirmation</p>
          </div>

          <div className="patient-stat-card confirmed-card">
            <div className="stat-card-top">
              <div className="stat-icon confirmed-icon">✓</div>
              <span className="stat-label">CONFIRMED</span>
            </div>

            <h3>Confirmed Appointments</h3>

            <h2>{loading ? "..." : confirmedAppointments}</h2>

            <p>Your confirmed appointments</p>
          </div>

        </div>

        {/* Dashboard Actions */}
        <div className="patient-actions-section">

          <div className="actions-heading">
            <h2>Quick Actions</h2>
            <p>What would you like to do today?</p>
          </div>

          <div className="patient-dashboard-actions">

            <Link to="/doctors" className="patient-action-card">
              <div className="action-icon doctors-action-icon">
                ✚
              </div>

              <div className="action-content">
                <h3>Find Doctors</h3>
                <p>Explore doctors and book your appointment.</p>
              </div>

              <span className="action-arrow">→</span>
            </Link>

            <Link to="/my-appointments" className="patient-action-card">
              <div className="action-icon appointments-action-icon">
                ▣
              </div>

              <div className="action-content">
                <h3>My Appointments</h3>
                <p>View and manage your booked appointments.</p>
              </div>

              <span className="action-arrow">→</span>
            </Link>

          </div>
        </div>

        {/* Footer Note */}
        <div className="patient-dashboard-note">
          <span>♥</span>
          Your health matters. MediBook makes healthcare simpler.
        </div>

      </div>
    </div>
  );
};

export default PatientDashboard;

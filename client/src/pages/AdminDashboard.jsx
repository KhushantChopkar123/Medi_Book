
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://medi-book-x63y.onrender.com/api/admin/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch statistics.");
        }

        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="admin-dashboard">

      {/* Header */}
      <div className="admin-dashboard-header">
        <div>
          <span className="admin-welcome-tag">
            MEDIBOOK ADMIN PANEL
          </span>

          <h1>Admin Dashboard</h1>

          <p>
            Welcome back! Manage your doctors, patients and appointments.
          </p>
        </div>

        <div className="admin-header-icon">✚</div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="admin-message">
          Loading dashboard statistics...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="admin-error">{error}</div>
      )}

      {/* Statistics */}
      {!loading && !error && (
        <div className="admin-stats">

          <div className="admin-card doctors-card">
            <div className="admin-card-top">
              <div className="admin-stat-icon">♟</div>
              <span className="admin-card-label">DOCTORS</span>
            </div>

            <h3>Total Doctors</h3>
            <h2>{stats.totalDoctors}</h2>
            <p>Registered doctors in MediBook</p>
          </div>

          <div className="admin-card patients-card">
            <div className="admin-card-top">
              <div className="admin-stat-icon">♙</div>
              <span className="admin-card-label">PATIENTS</span>
            </div>

            <h3>Total Patients</h3>
            <h2>{stats.totalPatients}</h2>
            <p>Registered patients in MediBook</p>
          </div>

          <div className="admin-card appointments-card">
            <div className="admin-card-top">
              <div className="admin-stat-icon">▣</div>
              <span className="admin-card-label">APPOINTMENTS</span>
            </div>

            <h3>Total Appointments</h3>
            <h2>{stats.totalAppointments}</h2>
            <p>Appointments booked by patients</p>
          </div>

        </div>
      )}

      {/* Quick Actions */}
      <div className="admin-quick-actions">

        <div className="admin-actions-heading">
          <h2>Quick Actions</h2>
          <p>Manage your healthcare platform easily.</p>
        </div>

        <div className="admin-actions">

          <Link to="/admin/add-doctor" className="admin-action-card">
            <span className="action-icon">+</span>

            <span className="action-text">
              <strong>Add New Doctor</strong>
              <small>Register a new doctor</small>
            </span>

            <span className="action-arrow">→</span>
          </Link>

          <Link to="/admin/manage-doctors" className="admin-action-card">
            <span className="action-icon">☷</span>

            <span className="action-text">
              <strong>Manage Doctors</strong>
              <small>View and manage doctors</small>
            </span>

            <span className="action-arrow">→</span>
          </Link>

        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;

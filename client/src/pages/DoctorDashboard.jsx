
import { useEffect, useState } from "react";
import "./DoctorDashboard.css";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://medi-book-x63y.onrender.com/api/appointments/doctor",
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
    <div className="doctor-dashboard">
      <div className="doctor-dashboard-container">

        {/* Welcome Section */}
        <div className="doctor-dashboard-header">
          <div>
            <span className="doctor-dashboard-tag">
              DOCTOR DASHBOARD
            </span>

            <h1>
              Welcome to your <span>Dashboard!</span>
            </h1>

            <p>
              Manage your patient appointments and stay updated with your schedule.
            </p>
          </div>

          <div className="doctor-welcome-icon">
            ✚
          </div>
        </div>

        {/* Statistics */}
        <div className="doctor-stats">

          <div className="doctor-stat-card doctor-total-card">
            <div className="doctor-stat-top">
              <div className="doctor-stat-icon doctor-total-icon">
                ▦
              </div>
              <span className="doctor-stat-label">OVERVIEW</span>
            </div>

            <h3>Total Appointments</h3>
            <h2>{loading ? "..." : totalAppointments}</h2>
            <p>All appointments received</p>
          </div>

          <div className="doctor-stat-card doctor-pending-card">
            <div className="doctor-stat-top">
              <div className="doctor-stat-icon doctor-pending-icon">
                ◷
              </div>
              <span className="doctor-stat-label">WAITING</span>
            </div>

            <h3>Pending Appointments</h3>
            <h2>{loading ? "..." : pendingAppointments}</h2>
            <p>Appointments awaiting confirmation</p>
          </div>

          <div className="doctor-stat-card doctor-confirmed-card">
            <div className="doctor-stat-top">
              <div className="doctor-stat-icon doctor-confirmed-icon">
                ✓
              </div>
              <span className="doctor-stat-label">CONFIRMED</span>
            </div>

            <h3>Confirmed Appointments</h3>
            <h2>{loading ? "..." : confirmedAppointments}</h2>
            <p>Appointments confirmed by you</p>
          </div>

        </div>

        {/* Information Section */}
        <div className="doctor-dashboard-info">
          <div className="doctor-info-icon">♥</div>

          <div>
            <h3>Quality healthcare starts with you.</h3>
            <p>
              Keep track of your appointments and provide the best care to your patients.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DoctorDashboard;


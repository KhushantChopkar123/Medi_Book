

import { useEffect, useState } from "react";
import "./DoctorAppointments.css";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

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

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch appointments.");
      }

      setAppointments(data.appointments || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (appointmentId, status) => {
    try {
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://medi-book-x63y.onrender.com/api/appointments/${appointmentId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status.");
      }

      setMessage(data.message);
      await fetchAppointments();

    } catch (error) {
      setError(error.message);
    }
  };

  if (loading) {
    return (
      <div className="doctor-appointments-loading">
        <div className="appointments-spinner"></div>
        <p>Loading your appointments...</p>
      </div>
    );
  }

  return (
    <div className="doctor-appointments-container">

      <div className="doctor-appointments-content">

        {/* Page Header */}
        <div className="doctor-appointments-header">
          <div>
            <span className="appointments-tag">
              DOCTOR PORTAL
            </span>

            <h1>My Appointments</h1>

            <p>
              View and manage appointments booked by your patients.
            </p>
          </div>

          <div className="appointments-header-icon">
            ▣
          </div>
        </div>

        {/* Appointment Summary */}
        <div className="appointments-summary">
          <div className="appointments-summary-card">
            <span className="summary-icon summary-total-icon">▦</span>
            <div>
              <h3>{appointments.length}</h3>
              <p>Total Appointments</p>
            </div>
          </div>

          <div className="appointments-summary-card">
            <span className="summary-icon summary-pending-icon">◷</span>
            <div>
              <h3>
                {appointments.filter(
                  (item) => item.status === "pending"
                ).length}
              </h3>
              <p>Pending</p>
            </div>
          </div>

          <div className="appointments-summary-card">
            <span className="summary-icon summary-confirmed-icon">✓</span>
            <div>
              <h3>
                {appointments.filter(
                  (item) => item.status === "confirmed"
                ).length}
              </h3>
              <p>Confirmed</p>
            </div>
          </div>
        </div>

        {/* Success and Error Messages */}
        {message && (
          <p className="doctor-appointments-success">
            ✓ {message}
          </p>
        )}

        {error && (
          <p className="doctor-appointments-error">
            {error}
          </p>
        )}

        {/* Appointment List Heading */}
        <div className="appointments-list-heading">
          <div>
            <h2>Patient Appointments</h2>
            <p>Review your scheduled patient visits.</p>
          </div>

          <span className="appointments-count">
            {appointments.length} Appointments
          </span>
        </div>

        {/* Empty State */}
        {!error && appointments.length === 0 && (
          <div className="doctor-appointments-empty">
            <div className="empty-appointment-icon">▣</div>
            <h3>No Appointments Yet</h3>
            <p>
              Your patient appointments will appear here when someone books.
            </p>
          </div>
        )}

        {/* Appointment Cards */}
        <div className="doctor-appointments-list">

          {appointments.map((appointment) => (
            <div
              className="doctor-appointment-card"
              key={appointment._id}
            >

              <div className="appointment-card-header">
                <div className="patient-avatar">
                  {(appointment.patientId?.name || "P")
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div className="patient-heading">
                  <h3>
                    {appointment.patientId?.name || "Patient"}
                  </h3>
                  <p>Patient</p>
                </div>

                <span
                  className={`appointment-status ${appointment.status}`}
                >
                  {appointment.status}
                </span>
              </div>

              <div className="appointment-card-divider"></div>

              <div className="appointment-details">

                <div className="appointment-detail-row">
                  <span className="detail-icon">✉</span>
                  <div>
                    <small>Email Address</small>
                    <p>
                      {appointment.patientId?.email || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="appointment-detail-row">
                  <span className="detail-icon">▦</span>
                  <div>
                    <small>Appointment Date</small>
                    <p>
                      {new Date(
                        appointment.appointmentDate
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="appointment-detail-row">
                  <span className="detail-icon">◷</span>
                  <div>
                    <small>Appointment Time</small>
                    <p>{appointment.appointmentTime}</p>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              {appointment.status === "pending" && (
                <button
                  className="doctor-action-btn confirm-btn"
                  onClick={() =>
                    updateStatus(appointment._id, "confirmed")
                  }
                >
                  ✓ Confirm Appointment
                </button>
              )}

              {appointment.status === "confirmed" && (
                <button
                  className="doctor-action-btn complete-btn"
                  onClick={() =>
                    updateStatus(appointment._id, "completed")
                  }
                >
                  ✓ Mark as Completed
                </button>
              )}

              {appointment.status === "completed" && (
                <div className="appointment-completed-note">
                  ✓ Appointment Successfully Completed
                </div>
              )}

              {appointment.status === "cancelled" && (
                <div className="appointment-cancelled-note">
                  Appointment Cancelled
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default DoctorAppointments;

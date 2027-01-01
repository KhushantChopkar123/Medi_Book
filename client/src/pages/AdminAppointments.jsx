

import { useEffect, useState } from "react";
import "./AdminAppointments.css";

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://medi-book-x63y.onrender.com/api/admin/appointments",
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
      setError("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Cancel Appointment
  const handleCancel = async (appointmentId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://medi-book-x63y.onrender.com/api/admin/appointments/${appointmentId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            status: "cancelled"
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to cancel appointment.");
      }

      setMessage(data.message);
      await fetchAppointments();

    } catch (error) {
      setError(error.message);
    }
  };

  if (loading) {
    return (
      <div className="admin-appointments-container">
        <p className="loading-message">Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="admin-appointments-container">

      {/* Page Header */}
      <div className="admin-appointments-header">

        <div>
          <h2>Manage Appointments</h2>

          <p className="admin-appointments-subtitle">
            View all patient appointments across MediBook.
          </p>
        </div>

        {/* Appointment Count */}
        <div className="appointment-count">
          <span className="count-label">
            Total Appointments
          </span>

          <span className="count-number">
            {appointments.length}
          </span>
        </div>

      </div>

      {/* Messages */}
      {error && <p className="error-message">{error}</p>}
      {message && <p className="success-message">{message}</p>}

      {/* Empty State */}
      {!error && appointments.length === 0 && (
        <p className="empty-message">
          No appointments found.
        </p>
      )}

      {/* Appointments Table */}
      {!error && appointments.length > 0 && (

        <div className="admin-appointments-table-wrapper">

          <table className="admin-appointments-table">

            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appointment) => (

                <tr key={appointment._id}>

                  <td data-label="Patient">
                    <div className="patient-info">
                      <strong>
                        {appointment.patientId?.name || "N/A"}
                      </strong>

                      <small>
                        {appointment.patientId?.email || ""}
                      </small>
                    </div>
                  </td>

                  <td data-label="Doctor">
                    {appointment.doctorId?.userId?.name || "N/A"}
                  </td>

                  <td data-label="Specialization">
                    {appointment.doctorId?.specialization || "N/A"}
                  </td>

                  <td data-label="Date">
                    {new Date(
                      appointment.appointmentDate
                    ).toLocaleDateString()}
                  </td>

                  <td data-label="Time">
                    {appointment.appointmentTime}
                  </td>

                  <td data-label="Status">
                    <span className={`admin-status ${appointment.status}`}>
                      {appointment.status}
                    </span>
                  </td>

                  <td data-label="Action">

                    {["pending", "confirmed"].includes(appointment.status) ? (

                      <button
                        className="admin-cancel-btn"
                        onClick={() => handleCancel(appointment._id)}
                      >
                        Cancel
                      </button>

                    ) : (
                      <span className="no-action">-</span>
                    )}

                  </td>

                </tr>

              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default AdminAppointments;


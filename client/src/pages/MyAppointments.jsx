
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MyAppointments.css";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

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

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch appointments.");
      }

      setAppointments(data.appointments);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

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
        `https://medi-book-x63y.onrender.com/api/appointments/${appointmentId}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to cancel appointment.");
      }

      setMessage(data.message);
      await fetchAppointments();

    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div className="my-appointments-page">

      <Link
        to="/patient/dashboard"
        style={{
          display: "inline-block",
          marginBottom: "20px",
          padding: "10px 18px",
          backgroundColor: "#2563eb",
          color: "white",
          textDecoration: "none",
          borderRadius: "6px",
          fontWeight: "600"
        }}
      >
        ← Back to Dashboard
      </Link>

      <h1>My Appointments</h1>
      <p>View and manage your doctor appointments.</p>

      {message && <p className="booking-success">{message}</p>}
      {error && <p className="booking-error">{error}</p>}

      {appointments.length === 0 ? (
        <p className="no-appointments">
          You have not booked any appointments yet.
        </p>
      ) : (
        <div className="appointments-list">
          {appointments.map((appointment) => {
            const doctor = appointment.doctorId;

            return (
              <div className="appointment-card" key={appointment._id}>
                <h3>
                  Dr. {doctor?.userId?.name || "Doctor"}
                </h3>

                <p>
                  Specialization: {doctor?.specialization || "N/A"}
                </p>

                <p>
                  Consultation Fees: ₹{doctor?.fees ?? "N/A"}
                </p>

                <p>
                  Date: {new Date(appointment.appointmentDate).toLocaleDateString()}
                </p>

                <p>Time: {appointment.appointmentTime}</p>

                <p>
                  Status: <strong>{appointment.status}</strong>
                </p>

                {["pending", "confirmed"].includes(appointment.status) &&
                  new Date(appointment.appointmentDate) > new Date() && (
                    <button
                      className="cancel-appointment-btn"
                      onClick={() => handleCancel(appointment._id)}
                    >
                      Cancel Appointment
                    </button>
                  )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;

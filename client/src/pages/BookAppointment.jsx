
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./BookAppointment.css";

const BookAppointment = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await fetch("https://medi-book-x63y.onrender.com/api/doctors");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch doctor.");
        }

        const selectedDoctor = data.doctors.find(
          (item) => item.id === doctorId
        );

        if (!selectedDoctor) {
          throw new Error("Doctor not found.");
        }

        setDoctor(selectedDoctor);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [doctorId]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://medi-book-x63y.onrender.com/api/appointments/book",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            doctorId,
            appointmentDate,
            appointmentTime
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed.");
      }

      setMessage("Appointment booked successfully!");

      setTimeout(() => {
        navigate("/my-appointments");
      }, 1200);

    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading doctor details...</p>;

  if (!doctor) return <p>{error || "Doctor not found."}</p>;

  return (
    <div className="booking-page">
      <div className="booking-card">
        <h1>Book Appointment</h1>

        <div className="booking-doctor-info">
          <h3>Dr. {doctor.name}</h3>
          <p>{doctor.specialization}</p>
          <p>Experience: {doctor.experience} years</p>
          <p>Consultation Fees: ₹{doctor.fees}</p>
          <p>Available Days: {doctor.availableDays.join(", ")}</p>
        </div>

        <form onSubmit={handleBooking}>
          <label>Appointment Date</label>
          <input
            type="date"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
            min={new Date().toLocaleDateString("en-CA")}
            required
          />

          <label>Appointment Time</label>
          <input
            type="time"
            value={appointmentTime}
            onChange={(e) => setAppointmentTime(e.target.value)}
            required
          />

          {message && <p className="booking-success">{message}</p>}
          {error && <p className="booking-error">{error}</p>}

          <button type="submit">Confirm Appointment</button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;

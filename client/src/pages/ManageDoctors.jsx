
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ManageDoctors.css";

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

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

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleDeactivate = async (doctorId) => {
    const confirmDeactivate = window.confirm(
      "Are you sure you want to deactivate this doctor?"
    );

    if (!confirmDeactivate) return;

    try {
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://medi-book-x63y.onrender.com/api/doctors/${doctorId}/deactivate`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to deactivate doctor.");
      }

      setDoctors((prev) =>
        prev.filter((doctor) => doctor.id !== doctorId)
      );

      setMessage("Doctor deactivated successfully!");

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="manage-doctors-page">

      <div className="manage-doctors-header">
        <div>
          <h1>Manage Doctors</h1>
          <p>View and manage enrolled doctors.</p>
        </div>

        <Link to="/admin/add-doctor" className="manage-add-btn">
          + Add Doctor
        </Link>
      </div>

      {loading && <p>Loading doctors...</p>}

      {error && <p className="form-error">{error}</p>}

      {message && <p className="form-success">{message}</p>}

      {!loading && !error && (
        <div className="doctors-table-container">

          <table className="doctors-table">
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Fees</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {doctors.length > 0 ? (
                doctors.map((doctor) => (
                  <tr key={doctor.id}>
                    <td>{doctor.name}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.experience} years</td>
                    <td>₹{doctor.fees}</td>
                    <td>
                      <button
                        className="deactivate-btn"
                        onClick={() => handleDeactivate(doctor.id)}
                      >
                        Deactivate
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No active doctors found.</td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      )}

    </div>
  );
};

export default ManageDoctors;


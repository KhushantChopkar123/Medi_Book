
import { useEffect, useState } from "react";
import "./AdminPatients.css";

const AdminPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPatients = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://medi-book-x63y.onrender.com/api/admin/patients",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch patients.");
      }

      setPatients(data.patients || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div className="admin-patients-container">

      {/* Page Header */}
      <div className="admin-patients-header">
        <div>
          <h1>Manage Patients</h1>
          <p className="admin-patients-subtitle">
            View all registered patients in MediBook.
          </p>
        </div>
      </div>

      {/* Patient Count */}
      {!loading && !error && (
        <div className="admin-patients-count">
          <div className="patients-count-icon">♙</div>
          <div>
            <span>Total Patients</span>
            <h2>{patients.length}</h2>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <p className="patients-loading">Loading patients...</p>
      )}

      {/* Error */}
      {error && (
        <p className="patients-error">{error}</p>
      )}

      {/* Empty State */}
      {!loading && !error && patients.length === 0 && (
        <div className="patients-empty">
          <h3>No Patients Found</h3>
          <p>No patients have registered yet.</p>
        </div>
      )}

      {/* Patients Table */}
      {!loading && !error && patients.length > 0 && (
        <div className="admin-patients-table-wrapper">

          <table className="admin-patients-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Patient Name</th>
                <th>Email</th>
                <th>Registration Date</th>
              </tr>
            </thead>

            <tbody>
              {patients.map((patient, index) => (
                <tr key={patient._id}>
                  <td data-label="#"> 
                    <span className="patient-number">
                      {index + 1}
                    </span>
                  </td>

                  <td data-label="Patient Name">
                    <span className="patient-name">
                      {patient.name}
                    </span>
                  </td>

                  <td data-label="Email">
                    <span className="patient-email">
                      {patient.email}
                    </span>
                  </td>

                  <td data-label="Registration Date">
                    {new Date(
                      patient.createdAt
                    ).toLocaleDateString()}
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

export default AdminPatients;

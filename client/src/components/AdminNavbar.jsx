
import { Link, useNavigate } from "react-router-dom";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="admin-navbar">
      <Link to="/admin/dashboard" className="admin-logo">
        MediBook Admin
      </Link>

      <div className="admin-nav-links">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/add-doctor">Add Doctor</Link>
        <Link to="/admin/manage-doctors">Manage Doctors</Link>
        <Link to="/admin/appointments">Appointments</Link>
        <Link to="/admin/patients">Patients</Link>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default AdminNavbar;


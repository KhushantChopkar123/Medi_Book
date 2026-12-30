
import { Link, useNavigate } from "react-router-dom";
import "./DoctorNavbar.css";

const DoctorNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="doctor-navbar">
      <Link to="/doctor/dashboard" className="doctor-logo">
        MediBook Doctor
      </Link>

      <div className="doctor-nav-links">
        <Link to="/doctor/dashboard">Dashboard</Link>
        <Link to="/doctor/appointments">Appointments</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default DoctorNavbar;

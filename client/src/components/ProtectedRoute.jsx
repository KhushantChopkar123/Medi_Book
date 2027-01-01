
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setAuthorized(false);
          return;
        }

        const response = await fetch(
          "https://medi-book-x63y.onrender.com/api/auth/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok || data.user.role !== allowedRole) {
          setAuthorized(false);
          return;
        }

        localStorage.setItem("user", JSON.stringify(data.user));
        setAuthorized(true);

      } catch (error) {
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, [allowedRole]);

  if (loading) {
    return <p>Checking login...</p>;
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

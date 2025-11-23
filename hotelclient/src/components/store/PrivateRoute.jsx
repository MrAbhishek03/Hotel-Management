import { Navigate } from "react-router-dom";
import { useAuth } from "../store/auth";

const PrivateRoute = ({ children }) => {
  const { accessToken, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  // If not logged in, redirect to login page
  if (!accessToken) return <Navigate to="/login" replace />;

  // Else show the page
  return children;
};

export default PrivateRoute;    
import { Navigate } from "react-router-dom";
import { useAuth } from "../store/auth";

const AuthRoute = ({ children }) => {
  const { accessToken, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  // If already logged in, go to home
  if (accessToken) return <Navigate to="/" replace />;

  // Else show login/register
  return children;
};

export default AuthRoute;
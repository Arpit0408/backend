import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../context/AuthContext.jsx";

const ProtectedRoute = ({ children }) => {
  const { accessToken } = useAuth();
  const isAuthenticated = !!accessToken;

  // if (!isAuthenticated) {
  //   return <Navigate to="/login" replace />;
  // }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;

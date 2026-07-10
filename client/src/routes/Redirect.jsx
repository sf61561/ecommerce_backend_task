import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Redirect = () => {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  if (user.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (user.role === "user") {
    return <Navigate to="/user/dashboard" replace />;
  }

  return <Navigate to="/auth/login" replace />;
}

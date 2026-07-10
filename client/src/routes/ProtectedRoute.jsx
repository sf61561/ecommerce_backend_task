import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ role }) => {
    const { user,isAuthLoading } = useAuth();

    if (isAuthLoading) {
        return <div className="text-black">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/auth/login" replace />;
    }
    if (role && user.role !== role) {
        return <Navigate to="/" replace />;
    }
    return <Outlet />;
};

export default ProtectedRoute;

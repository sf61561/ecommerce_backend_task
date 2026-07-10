import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";


function AuthLayout() {
    return (
        <div>
            <ToastContainer />
            <Outlet />
        </div>
    );
}

export default AuthLayout;
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";


function UsersLayout() {
    return (
        <div>
            <ToastContainer />
            <Outlet />
        </div>
    );
}

export default UsersLayout;

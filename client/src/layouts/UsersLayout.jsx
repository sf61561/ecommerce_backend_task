import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import UserSidebar from "../components/UserSidebar";
import UserNavbar from "../components/UserNavbar";


function UsersLayout() {
    return (
        <div className="flex h-screen bg-gray-100">
            <ToastContainer />
            <UserSidebar />
            <div className="flex flex-col w-5/6">
                <UserNavbar />
                <Outlet />
            </div>
        </div>
    );
}

export default UsersLayout;

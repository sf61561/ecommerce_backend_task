import { Outlet, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";


function AdminLayout() {
    const locations = useLocation().pathname.split('/admin/')[1]?.split('/') || [];
    console.log(locations);
    return (
        <div className="flex">
            <ToastContainer />
            <AdminSidebar />
            <div className="flex-1">
                <AdminNavbar />
                <Outlet />
            </div>
        </div>
    );
}

export default AdminLayout;
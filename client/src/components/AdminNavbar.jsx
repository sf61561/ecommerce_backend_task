import { useLocation } from "react-router-dom";


const AdminNavbar = () => {
    let location = useLocation().pathname.split('/admin/')[1].split('/')[0] || '';
    location = location.charAt(0).toUpperCase() + location.slice(1);
    return (
        <div className="w-full h-20 flex items-center justify-items-center">
            <h1 className="text-2xl font-bold px-8">{location}</h1>
        </div>
    );
};

export default AdminNavbar;
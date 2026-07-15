import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { TbLayoutDashboard, TbPackage, TbUsers, TbUserCircle,TbCategory } from "react-icons/tb";
import { useState } from "react";

function AdminSidebar() {
    const {user,setUser,setAccessToken} = useAuth();
    const location = useLocation();
    const menuItems = [
        { name: "Dashboard", path: "/admin/dashboard", icon: <TbLayoutDashboard /> },
        { name: "Products", path: "/admin/products", icon: <TbPackage /> },
        { name: "Categories", path: "/admin/categories", icon: <TbCategory /> },
        { name: "Users", path: "/admin/users", icon: <TbUsers /> },
        { name: "My Profile", path: "/admin/profile", icon: <TbUserCircle /> },
    ];
    const [isActive, setIsActive] = useState(location.pathname);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/logout`, {
                    method: 'POST',
                    credentials: 'include'
                }
            );
            if (!response.ok) {
                throw new Error('Logout failed');
            }
            toast.success('Logged out successfully', { position: "top-right", autoClose: 2000 });
            setUser(null);
            setAccessToken(null);
            navigate("/auth/login", { replace: true });
        } catch (error) {
            console.error('Error logging out:', error);
            toast.error('Error logging out');
        }
    }
    return (
        <div className="w-1/6 flex flex-col justify-between h-screen bg-gray-800 text-white sticky top-0">
            <h1 className="w-full h-20 flex flex-col justify-center items-center text-2xl font-bold"><span>E-Commerce</span><span>Admin</span></h1>
            <nav>
                <ul>
                    {menuItems.map((item, index) => (
                        <Link to={item.path} className={`flex items-center gap-2 hover:text-black text-lg hover:bg-white ${isActive === item.path ? 'text-black bg-white' : ''}`} onClick={() => setIsActive(item.path)} key={index}>
                            <li key={index} className="flex items-center gap-2 px-4 py-2 hover:text-black ">
                                <div>{item.icon}</div>
                                {item.name}
                            </li>
                        </Link>
                    ))}
                </ul>
            </nav>
            <div className="flex flex-col items-center">
                <p className="text-white">{user?.email}</p>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded mt-4">
                    Logout
                </button>
            </div>
        </div>
    );
}

export default AdminSidebar;
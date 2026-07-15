import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const UserSidebar = () => {
    const {pathname} = useLocation();
    const { user, setUser, setAccessToken } = useAuth();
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
            toast.success('Logged out successfully');
            setUser(null);
            setAccessToken(null);
            navigate("/auth/login", { replace: true });
        } catch (error) {
            console.error('Error logging out:', error);
            toast.error('Error logging out');
        }
    }
    return (
        <div className="w-1/6 flex flex-col justify-between h-screen bg-gray-800 text-white py-4">
            <h1 className='text-2xl font-bold flex items-center justify-center h-12'>E-commerce BD</h1>
            <ul className='flex flex-col text-lg'>
                <Link to="/user/dashboard">
                    <li className={`hover:text-black hover:bg-white px-4 py-2 ${pathname === "/user/dashboard" ? "text-black bg-white" : ""}`}>Dashboard</li>
                </Link>
                <Link to="/user/orders">
                    <li className={`hover:text-black hover:bg-white px-4 py-2 ${pathname === "/user/orders" ? "text-black bg-white" : ""}`}>Orders</li>
                </Link>
                <Link to="/user/products">
                    <li className={`hover:text-black hover:bg-white px-4 py-2 ${pathname === "/user/products" ? "text-black bg-white" : ""}`}>Products</li>
                </Link>
                <Link to="/user/profile">
                    <li className={`hover:text-black hover:bg-white px-4 py-2 ${pathname === "/user/profile" ? "text-black bg-white" : ""}`}>Profile</li>
                </Link>
            </ul>
            <div className="flex flex-col items-center gap-2">
                <h1>{user?.email}</h1>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">
                    Logout
                </button>
            </div>
        </div>
    );
};

export default UserSidebar;

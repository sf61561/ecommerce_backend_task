import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

function UserDashboard() {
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
        <div>
            <h1 className="text-black">Welcome, {user?.full_name}!</h1>
            <p>Email: {user?.email}</p>
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded mt-4">
                Logout
            </button>
        </div>
    );
}

export default UserDashboard;

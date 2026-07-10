import { useEffect, useState } from "react";
import AdminDashboardCard from "../components/AdminDashboardCard";
import { FaUsers, FaBox } from "react-icons/fa";
import { Link } from "react-router-dom";


function AdminDashboard() {
    const [totalUsers, setTotalUsers] = useState(0);
    const [totalProducts, setTotalProducts] = useState(0);
    const fetchTotalUsers = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/users/length`);
            const data = await response.json();
            setTotalUsers(data.length);
        } catch (error) {
            console.error("Error fetching total users:", error);
        }
    };

    const fetchTotalProducts = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products/length`);
            const data = await response.json();
            setTotalProducts(data.length);
        } catch (error) {
            console.error("Error fetching total products:", error);
        }
    };

    useEffect(() => {
        fetchTotalUsers();
        fetchTotalProducts();
    }, []);

    return (
        <div className="px-8 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AdminDashboardCard icon={<FaUsers />} title="Total Users" value={totalUsers} />
                <AdminDashboardCard icon={<FaBox />} title="Total Products" value={totalProducts} />
            </div>
            <h1 className="text-2xl font-bold mt-8">Quick Actions</h1>
            <div>
                <Link to="/admin/products/create" className="h-40 w-50 flex items-center justify-center text-xl bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4">
                    + Add Product
                </Link>
            </div>
        </div>
    );
}

export default AdminDashboard;
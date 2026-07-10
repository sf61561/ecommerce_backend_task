import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";

const AdminCategory = () => {
    const [categories, setCategories] = useState([]);
    const [parentCategories, setParentCategories] = useState('');
    const navigate = useNavigate();
    const fetchCategories = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`);
            if (!response.ok) {
                throw new Error("Failed to fetch categories");
            }
            const data = await response.json();
            setCategories(data);
        }
        catch (error) {
            console.error("Error fetching categories:", error);
        }
    };
    useEffect(() => {
        fetchCategories();
    }, []);
    console.log(categories);
    
    const categoryMap = categories.reduce((acc, category) => {
        acc[category.id] = category.name;
        return acc;
    }, {});
    
    return (
        <div className="px-8 py-4">
            <div className="flex justify-between items-center mb-4 mt-4">
                <h1 className="text-2xl font-bold">Category List</h1>
                <Link to="/admin/categories/create" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">+Add Category</Link>
            </div>
            <table className="w-full mt-4 border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-300 px-4 py-2">ID</th>
                        <th className="border border-gray-300 px-4 py-2">Name</th>
                        <th className="border border-gray-300 px-4 py-2">Slug</th>
                        <th className="border border-gray-300 px-4 py-2">Description</th>
                        <th className="border border-gray-300 px-4 py-2">Parent Category</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((category) => (
                        <tr key={category.id}>
                            <td className="border border-gray-300 px-4 py-2">{category.id}</td>
                            <td className="border border-gray-300 px-4 py-2">{category.name}</td>
                            <td className="border border-gray-300 px-4 py-2">{category.slug}</td>
                            <td className="border border-gray-300 px-4 py-2">{category.description}</td>
                            <td className="border border-gray-300 px-4 py-2">{category.parent_id === null ? "None" : categoryMap[category.parent_id]}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminCategory;
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import dfs from "../../helpers/dfs.js";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const AdminCreateCategory = () => {
    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: "",
        parentCategoryId: null
    });
    console.log("Form Data:", formData);
    const [result, setResult] = useState([]);
    const [categories, setCategories] = useState([]);
    const fetchCategories = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`);
            const data = await response.json();
            setCategories(data);
        }
        catch (error) {
            console.error("Error fetching categories:", error);
        }
    };
    useEffect(() => {
        fetchCategories();
    }, [formData.parentCategoryid]);
    console.log(categories);
    const createCategory = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/create-category`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            toast.success(data.message, { position: "top-right", autoClose: 2000 });
        }
        catch (err) {
            console.error(err);
            toast.error("Failed to create category", { position: "top-right", autoClose: 2000 });
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        createCategory();
    }
    const navigate = useNavigate();
    return (
        <div className="px-8 py-4">
            <button className="flex items-center text-blue-500 hover:text-blue-700 gap-1" onClick={() => navigate(-1)}>
                <FaArrowLeft /> Back
            </button>
            <h1 className="text-2xl font-bold">Create Category</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="categoryName" className="block text-sm font-medium text-gray-700 mt-4">Category Name</label>
                    <input type="text" placeholder="Category Name" className="border border-blue-400 rounded px-4 py-2 w-full hover:border-2 hover:outline-0 focus:border-2 focus:outline-0" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                    <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mt-4">Slug</label>
                    <input type="text" placeholder="Slug" className="border border-blue-400 rounded px-4 py-2 w-full hover:border-2 hover:outline-0 focus:border-2 focus:outline-0" onChange={(e) => setFormData({...formData, slug: e.target.value})} />
                </div>
                <div>
                    <label htmlFor="categoryDescription" className="block text-sm font-medium text-gray-700 mt-4">Category Description</label>
                    <textarea placeholder="Category Description" className="border border-blue-400 rounded px-4 py-2 w-full hover:border-2 hover:outline-0 focus:border-2 focus:outline-0" onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                </div>
                <label htmlFor="parentCategory" className="block text-sm font-medium text-gray-700 mt-4">Parent Category</label>
                <select
                    name="parent_category_id"
                    value={formData.parentCategoryId}
                    onChange={(e) =>
                        setFormData({
                        ...formData,
                        parentCategoryId: e.target.value === "" ? null : Number(e.target.value),
                        })
                    }
                    >
                    <option value="">None</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                        {category.name}
                        </option>
                    ))}
                </select>
                <div>
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4">Create Category</button>
                </div>
            </form>
        </div>
    );
};
export default AdminCreateCategory;
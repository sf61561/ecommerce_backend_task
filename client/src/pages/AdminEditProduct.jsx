import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import dfs from "../../helpers/dfs.js";


const AdminEditProduct = () => {
    const params = useParams();
    const location = useLocation();
    const [formData,setFormData] = useState(location.state.formData);
    console.log("Form Data:", formData);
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
    }, []);
    const [result, setResult] = useState([]);
    useEffect(() => {
        if (!categories.length) return;

        const getResult = async () => {
            const res = await dfs.getresult(categories);
            setResult(res);
        };

        getResult();
    }, [categories]);
    console.log("DFS Result:", result?.filter(item => item.children.length === 0));
    const updateProduct = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products/${params.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (response.status === 409) {
                toast.error("Product with this SKU already exists", { position: "top-right", autoClose: 2000 });
            } else if (response.status === 200) {
                toast.success("Product updated successfully", { position: "top-right", autoClose: 2000 });
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to update product", { position: "top-right", autoClose: 2000 });
        }
    }
    const handleUpdate = (e) => {
        e.preventDefault();
        updateProduct();
    }
    return (
        <div className="px-8 py-4 create-product-form">
            <h1 className="text-xl font-bold">Update Product</h1>
            <form className="flex flex-col gap-4 mt-4 w-full" onSubmit={handleUpdate}>
                <div className="flex flex-col">
                    <label htmlFor="name">Product Name<span className="text-red-500">*</span></label>
                    <input type="text" name="name" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/> 
                </div>
                <div className="flex flex-col">
                    <label htmlFor="description">Product Description</label>
                    <textarea name="description" rows="5" placeholder="Product Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0"></textarea>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="sku">Product SKU<span className="text-red-500">*</span></label>
                    <input type="text" name="sku" placeholder="Product SKU" value={formData.sku} onChange={(e) => setFormData({...formData, sku: e.target.value})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/>
                </div>
                <div className="w-full flex gap-4">
                    <div className="flex flex-col w-1/2">
                        <label htmlFor="price">Product Price<span className="text-red-500">*</span></label>
                        <input type="number" name="price" step="0.01" placeholder="Product Price" value={formData.price} onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/>
                    </div>
                    <div className="flex flex-col w-1/2">
                        <label htmlFor="stock">Product Stock<span className="text-red-500">*</span></label>
                        <input type="number" name="stock" placeholder="Product Stock" value={formData.stock} onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value) || 0})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/>
                    </div>
                </div>
                <select onClick={(e) => setFormData({...formData, category_id: parseInt(e.target.value)})}>
                    <option value="">Select Category</option>
                    {result.filter(item => item.children.length === 0).map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <input type="submit" value="Update Product" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"/>
            </form>
        </div>
    );
};

export default AdminEditProduct;
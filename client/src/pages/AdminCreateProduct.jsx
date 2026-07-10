import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import dfs from "../../helpers/dfs";


const AdminCreateProduct = () => {
    const [formData,setFormData] = useState({
        name: "",
        description: "",
        sku: "",
        price: 0,
        stock: 0,
        category_id: null
    });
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
    }, []);
    const createProduct = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/create-product`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (response.status === 409) {
                toast.error("Product with this SKU already exists", { position: "top-right", autoClose: 2000 });
            } else if (response.status === 201) {
                toast.success("Product created successfully", { position: "top-right", autoClose: 2000 });
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to create product", { position: "top-right", autoClose: 2000 });
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        createProduct();
    }
    useEffect(() => {
        if (!categories.length) return;

        const getResult = async () => {
            const res = await dfs.getresult(categories);
            setResult(res);
        };

        getResult();
    }, [categories]);
    return (
        <div className="px-8 py-4 create-product-form">
            <h1 className="text-xl font-bold">Create Product</h1>
            <form className="flex flex-col gap-4 mt-4 w-full" onSubmit={handleSubmit}>
                <div className="flex flex-col">
                    <label htmlFor="name">Product Name<span className="text-red-500">*</span></label>
                    <input type="text" name="name" placeholder="Product Name" onChange={(e) => setFormData({...formData, name: e.target.value})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/> 
                </div>
                <div className="flex flex-col">
                    <label htmlFor="description">Product Description</label>
                    <textarea name="description" rows="5" placeholder="Product Description" onChange={(e) => setFormData({...formData, description: e.target.value})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0"></textarea>
                </div>
                <div className="flex flex-col">
                    <label htmlFor="sku">Product SKU<span className="text-red-500">*</span></label>
                    <input type="text" name="sku" placeholder="Product SKU" onChange={(e) => setFormData({...formData, sku: e.target.value})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/>
                </div>
                <div className="w-full flex gap-4">
                    <div className="flex flex-col w-1/3">
                        <label htmlFor="price">Product Price<span className="text-red-500">*</span></label>
                        <input type="number" name="price" step="0.01" placeholder="Product Price" onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/>
                    </div>
                    <div className="flex flex-col w-1/3">
                        <label htmlFor="stock">Product Stock<span className="text-red-500">*</span></label>
                        <input type="number" name="stock" placeholder="Product Stock" onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value) || 0})} className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" required/>
                    </div>
                    <div className="flex flex-col w-1/3">
                        <label htmlFor="category">Product Category<span className="text-red-500">*</span></label>
                        <select className="py-1 px-2 border border-blue-400 rounded-lg hover:border-2 hover:outline-0" onChange={(e) => setFormData({...formData, category_id: e.target.value})}>
                            {result?.filter(item => item.children.length === 0).map((category) => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <input type="submit" value="Create Product" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"/>
            </form>
        </div>
    );
};

export default AdminCreateProduct;
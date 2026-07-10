import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";


const AdminProducts = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState();
    const [productsPerPage, setProductsPerPage] = useState(10);
    const [productsLength, setProductsLength] = useState(0);
    const handleEdit = (product) => {
        const data = {
            name: product.name,
            description: product.description,
            sku: product.sku,
            price: product.price,
            stock: product.stock,
            category_id: product.category_id
        };
        navigate(`/admin/products/edit/${product.id}`, {state: { formData: data } , replace: true });
    }
    const fetchProducts = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products`);
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProductsLength = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products/length`);
            if (!response.ok) {
                throw new Error("Failed to fetch products length");
            }
            const data = await response.json();
            setProductsLength(data.length);
        }
        catch (error) {
            console.error("Error fetching products length:", error);
        }
    };
    useEffect(() => {
        fetchProductsLength();
    }, []);
    const totalPages = Math.ceil(productsLength / productsPerPage);
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }
    const handleDelete = async (id) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products/${id}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                throw new Error("Failed to delete product");
            }
            fetchProducts();
        } catch (error) {
            console.error("Error deleting product:", error);
        }
    }
    return (
        <div className="px-8 py-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Product List</h1>
                <Link to="/admin/products/create" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    +Add products
                </Link>
            </div>
            <table className="w-full mt-4 border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-300 px-4 py-2">ID</th>
                        <th className="border border-gray-300 px-4 py-2">Name</th>
                        <th className="border border-gray-300 px-4 py-2">Description</th>
                        <th className="border border-gray-300 px-4 py-2">SKU</th>
                        <th className="border border-gray-300 px-4 py-2">Price</th>
                        <th className="border border-gray-300 px-4 py-2">Stock</th>
                        <th className="border border-gray-300 px-4 py-2">Created_at</th>
                        <th className="border border-gray-300 px-4 py-2">Updated_at</th>
                        <th className="border border-gray-300 px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products && products.map((product) => (
                        <tr key={product.id}>
                            <td className="border border-gray-300 px-4 py-2">{product.id}</td>
                            <td className="border border-gray-300 px-4 py-2">{product.name}</td>
                            <td className="border border-gray-300 px-4 py-2">{product.description}</td>
                            <td className="border border-gray-300 px-4 py-2">{product.sku}</td>
                            <td className="border border-gray-300 px-4 py-2">{product.price}</td>
                            <td className="border border-gray-300 px-4 py-2">{product.stock}</td>
                            <td className="border border-gray-300 px-4 py-2">{"Date: "+product.created_at.split('T')[0]+" Time: "+product.created_at.split('T')[1].split('Z')[0]}</td>
                            <td className="border border-gray-300 px-4 py-2">{"Date: "+product.updated_at.split('T')[0]+" Time: "+product.updated_at.split('T')[1].split('Z')[0]}</td>
                            <td className="border border-gray-300 px-4 py-2 flex flex-col items-center w-full gap-2">
                                <button className="flex items-center gap-1 bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600" onClick={() => handleEdit(product)}>
                                    <FaRegEdit />Edit
                                </button>
                                <button className="flex items-center gap-1 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" onClick={() => handleDelete(product.id)}>
                                    <MdDeleteOutline />Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div>
                {pageNumbers<=5 && pageNumbers.map((number) => (
                    <button key={number} className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-200">
                        {number}
                    </button>
                ))}
                {pageNumbers.length > 5 && (
                    <div className="flex gap-2">
                        {pageNumbers.slice(0, 5).map((number) => (
                            <button key={number} className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-200">
                                {number}
                            </button>
                        ))}
                        <span className="px-3 py-1">...</span>
                        {pageNumbers.slice(-1).map((number) => (
                            <button key={number} className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-200">
                                {number}
                            </button>
                        ))}
                    </div>
                )}
                <select className="mt-4 px-2 py-1 border border-gray-300 rounded" value={productsPerPage} onChange={(e) => setProductsPerPage(parseInt(e.target.value))}>
                    <option value="10" className={products?.length > 0 ? "bg-blue-500 text-white" : ""}  disabled={products?.length === 0}>10</option>
                    <option value="25" className={products?.length > 24 ? "bg-blue-500 text-white" : ""} disabled={products?.length < 25}>25</option>
                    <option value="50" className={products?.length > 49 ? "bg-blue-500 text-white" : ""} disabled={products?.length < 50}>50</option>
                    <option value="100" className={products?.length > 99 ? "bg-blue-500 text-white" : "disabled"} disabled={products?.length < 100}>100</option>
                </select>
            </div>
        </div>
    );
};

export default AdminProducts;
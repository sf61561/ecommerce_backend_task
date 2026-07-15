import { useEffect, useState } from 'react';
import UserProductCard from '../components/UserProductCard';

const UserProduct = () => {
    const [products, setProducts] = useState([]);
    const fetchProducts = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products`);
            const data = await response.json();
            setProducts(data);
        }
        catch (error) {
            console.error("Error fetching products:", error);
        }
    };
    useEffect(() => {
        fetchProducts();
    }, []);
    return (
        <div className="px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-4">
            {products.map((product) => (
                <UserProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

export default UserProduct;
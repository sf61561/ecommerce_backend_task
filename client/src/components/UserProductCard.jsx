import { useCart } from "../context/CartContext";

const UserProductCard = ({ product }) => {
    const { cart, setCart } = useCart();
    console.log(cart);
    const handleAddToCart = () => {
        const existingProduct = cart.find(item => item.id === product.id);
        if (existingProduct) {
            setCart(cart.map(item => 
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            setCart([...cart, { id: product.id, quantity: 1 }]);
        }
    };
    console.log("Current cart state:", cart); // Debugging line to check the cart state
    return (
        <div className="bg-gray-200 flex flex-col justify-between shadow-xl rounded-lg p-4 h-80">
            <h2 className="text-lg font-semibold h-20">{product.name}</h2>
            <p className="text-gray-600 line-clamp-3 h-20" title={product.description}>
                {product.description}
            </p>
            <p className="text-gray-800 font-semibold h-10">Price: ৳{parseInt(product.price).toFixed(2)}</p>
            <div className="flex flex-col gap-3 h-30">
                <button onClick={handleAddToCart} className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 h-1/2">Add to Cart</button>
                <button className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 h-1/2">Buy Now</button>
            </div>
        </div>
    );
}

export default UserProductCard;
import { Link, useLocation } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from '../context/CartContext';

const UserNavbar = () => {
    const location = useLocation();
    const { pathname } = location;
    const paths =[
        {path: "/user/dashboard", name: "Dashboard"},
        {path: "/user/products", name: "Products"},
        {path: "/user/cart", name: "Cart"},
        {path: "/user/payment/:id", name: "Payment"}
    ]
    const currentPath = paths.find(p => p.path === pathname);
    const { cart } = useCart();
    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
    return (
        <div className="h-20 flex items-center px-8 justify-between bg-white shadow-md">
            <h1 className="text-xl font-bold">{currentPath ? currentPath.name : pathname}</h1>
            <form>
                <input type="search" placeholder="Search..." className=" w-90 ml-auto px-4 py-2 border rounded" />
                <input type="submit" value="Search" className="ml-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" />
            </form>
            <Link to="/user/cart">
                <button>
                    <FaShoppingCart size={24} />
                    <span className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center absolute top-4 right-4">{cartItemCount}</span>
                </button>
            </Link>
        </div>
    );
};

export default UserNavbar;

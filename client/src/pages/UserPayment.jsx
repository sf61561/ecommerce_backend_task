import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useState } from "react";
import { CardElement, useStripe, Elements } from "@stripe/react-stripe-js";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import CheckoutForm from "../components/CheckoutForm";

const UserPayment = () => {
    const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [orderItems, setOrderItems] = useState([]);
    const fetchOrderItems = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/order-items/${id}`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setOrderItems(data);
        } catch (error) {
            console.error("Error fetching order items:", error);
        }
    };

    useEffect(() => {
        fetchOrderItems();
    }, [id]);
    
    return (
        <div className="px-8 py-4">
            <h1 className="text-2xl font-bold mb-4">Payment</h1>
            <div>
                <h1 className="text-xl font-bold mb-4">Orders</h1>
                {orderItems.length > 0 ? (
                    <table className="w-full border-collapse border border-gray-300">
                        <thead>
                            <tr>
                                <th className="border border-gray-300 p-2 w-1/4">Product Name</th>
                                <th className="border border-gray-300 p-2 w-1/4">Quantity</th>
                                <th className="border border-gray-300 p-2 w-1/4">Price</th>
                                <th className="border border-gray-300 p-2 w-1/4">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                        {orderItems.map((item) => (
                            <tr key={item.id}>
                                <td className="border border-gray-300 p-2 text-center">{item.name}</td>
                                <td className="border border-gray-300 p-2 text-center">{item.quantity}</td>
                                <td className="border border-gray-300 p-2 text-center">{item.price}</td>
                                <td className="border border-gray-300 p-2 text-center">{item.quantity * item.price}</td>
                            </tr>
                        
                        ))}
                        <tr>
                            <td></td>
                            <td></td>
                            <td className="text-xl font-bold text-end">Total Amount:</td>
                            <td className="text-xl font-bold text-center" colSpan="4">
                                 {orderItems.reduce((total, item) => total + (item.quantity * item.price), 0)}
                            </td>
                        </tr>
                        </tbody>
                    </table>
                ) : (
                    <p>No order items found.</p>
                )}
            </div>
            <h1 className="text-xl my-4 font-bold">Card Details</h1>
           <Elements stripe={stripePromise}>
                <CheckoutForm clientSecret={location.state?.clientSecret} />
            </Elements>
        </div>
    );
};

export default UserPayment;
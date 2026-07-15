import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserCart = () => {
    const {user} = useAuth();
    const { cart,setCart,removeItem } = useCart();
    const [selectedItems, setSelectedItems] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState('stripe');
    const navigate = useNavigate();
    const getProductbyId = async (id) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products/${id}`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.error("Error fetching product by ID:", error);
            return null;
        }
    };

    useEffect(() => {
        const loadCartProducts = async () => {
            const itemsNeedingDetails = cart.filter(
                (item) => item.name === undefined || item.price === undefined
            );

            if (itemsNeedingDetails.length === 0) {
                return;
            }

            const productEntries = await Promise.all(
                itemsNeedingDetails.map(async (item) => {
                    const product = await getProductbyId(item.id);
                    return [item.id, product];
                })
            );

            const productMap = new Map(productEntries);

            setCart((prevCart) =>
                prevCart.map((item) => {
                    const product = productMap.get(item.id);

                    if (!product) {
                        return item;
                    }

                    return {
                        ...item,
                        name: product.name,
                        price: product.price,
                    };
                })
            );
        };

        loadCartProducts();
    }, [cart, setCart]);

    const handleSelection = async (e, item) => {
        if (e.target.checked) {
            setSelectedItems(prev => [...prev, item.id]);
        } else {
            setSelectedItems(prev => prev.filter(id => id !== item.id));
        }
    };

    const handleProceedToPayment = async () => {
        const selectedCart = cart.filter(item => selectedItems.includes(item.id));
        const totalAmount = selectedCart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const selectedCartItems = selectedCart.map(item => ({ id: item.id, price: item.price, quantity: item.quantity }));
        const orderData = {
            user_id: user.id,
            items: selectedCartItems,
            total_amount: totalAmount
        };
        console.log("Order Data:", orderData);
        const response = await fetch(`${import.meta.env.VITE_API_URL}/create-order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData),
        });
        if (response.ok) {
            const data = await response.json();
            console.log("Order creation response:", data);
            setCart(prevCart => prevCart.filter(item => !selectedItems.includes(item.id)));
            setSelectedItems([]);
            console.log("Order created successfully:", data.order);
            const paymentData = { userId: user.id, orderId: data.order, totalAmount: parseInt(totalAmount), provider: paymentMethod }
            console.log("Payment Data:", paymentData);
            try{
                const paymentResponse = await fetch(`${import.meta.env.VITE_API_URL}/create-payment`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(paymentData),
                });
                if (paymentResponse.ok) {
                    toast.success("Payment created successfully!");
                    const paymentData = await paymentResponse.json();
                    console.log("Payment creation response:", paymentData);
                    if(paymentMethod === 'stripe'){
                            navigate(`/user/payment/${data.order}`, {
                            replace: true,
                            state: { clientSecret: paymentData.payment.client_secret }
                        });
                    }
                    else if(paymentMethod === 'bkash'){
                        window.location.href = paymentData.payment.bkashURL;
                    }
                    console.log("Payment creation response:", paymentData);
                    // console.log("Payment creation response:", paymentData);
                } else {
                    const errorData = await paymentResponse.json();
                    console.error("Error creating payment:", errorData);
                    toast.error("Failed to create payment.");
                }
            }
            catch (error) {
                console.error("Error during payment creation:", error);
                toast.error("Failed to create payment.");
            }
        }
        else {
            const errorData = await response.json();
            console.error("Error creating order:", errorData);
            toast.error("Failed to create order.");
        }
    }
    const updateQuantity = async (id, newQuantity) => {
        setCart(prevCart => prevCart.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
    }
    return (
        <div className="px-8 py-4">
            <div>
                <h1 className="text-2xl font-bold mb-4">User Cart</h1>
                {cart.length === 0 ? (
                    <p className=' font-bold text-2xl w-full h-[calc(100vh-200px)] flex items-center justify-center'>Your cart is empty.</p>
                ) : (
                    <ul>
                        {cart.map((item) => (
                            <li key={item.id} className="mb-2">
                                <input type="checkbox" checked={selectedItems.includes(item.id)} onChange={(e) => handleSelection(e, item)}/>
                                
                                <span className="ml-2">{item.name} | Quantity: <button onClick={() => updateQuantity(item.id , item.quantity + 1)} className="bg-blue-500 text-white py-1 px-2 rounded">+</button> {item.quantity} <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="bg-blue-500 text-white py-1 px-2.5 rounded">-</button> | Price: ৳{item.price}</span>
                                
                                <button className='ml-2 bg-red-500 text-white py-1 px-2 rounded' onClick={() => removeItem(item.id)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            {cart.length > 0 && (
                <div>
                <div>
                    <h1>Checkout</h1>
                    <h1>Total: ৳{selectedItems.reduce((total, id) => {
                        const item = cart.find(p => p.id === id);
                        return total + (item ? item.price * item.quantity : 0);
                    }, 0).toFixed(2)}</h1>
                </div>
                <div>
                    <h1>Payment Method</h1>
                    <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                        <option value="stripe">Stripe</option>
                        <option value="bkash">Bkash</option>
                    </select>
                </div>
                <button onClick={handleProceedToPayment} className='bg-green-500 text-white py-2 px-4 rounded mt-4'>Proceed to Payment</button>
            </div>
            )}
        </div>
        
    );
};

export default UserCart;

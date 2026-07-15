import {
    useStripe,
    useElements,
    CardNumberElement,
    CardExpiryElement,
    CardCvcElement,
} from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function CheckoutForm({clientSecret}) {
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate ();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) {
            return;
        }
        const cardNumber = elements.getElement(CardNumberElement);
        const { error, paymentIntent } =
        await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: cardNumber
            }
        });
        if(paymentIntent && paymentIntent.status === 'succeeded') {
            console.log("Payment successful:", paymentIntent);
            toast.success("Payment successful!");
            navigate("/user/dashboard", { replace: true });
        }
        if (error) {
            toast.error(error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <CardNumberElement />
            <CardExpiryElement />
            <CardCvcElement />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" disabled={!stripe || !elements}>
                Pay
            </button>
        </form>
    );
}
import Payment from "../../models/Payment.js";
import stripe from "../config/stripe.js";

export default class StripeStrategy {
    async createPayment(orderId, totalAmount) {
        const paymentIntent = await stripe.paymentIntents.create({
            amount: totalAmount * 100,
            currency: "bdt",
            metadata: { orderId: orderId.toString() }
        });

        await Payment.create({
            orderId,
            provider: "stripe",
            transactionId: paymentIntent.id,
            amount: paymentIntent.amount / 100,
            status: "pending",
            rawResponse: paymentIntent
        });

        console.log("Payment Intent:", paymentIntent);
        return paymentIntent;
    }

    static async verifyPayment() {
    }

    static async refundPayment() {
    }
}

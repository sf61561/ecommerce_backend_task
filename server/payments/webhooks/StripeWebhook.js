import Order from "../../models/Order.js";
import Payment from "../../models/Payment.js";
import Product from "../../models/Product.js";
import stripe from "../config/stripe.js";

export default class StripeWebhook {
    static async handleStripeWebhook(req) {

        const event = stripe.webhooks.constructEvent(
            req.body,
            req.headers["stripe-signature"],
            process.env.STRIPE_WEBHOOK_SECRET
        );
        const paymentIntent = event.data.object;
        // console.log(paymentIntent.metadata);
        // console.log("Event:", event.type);

        switch (event.type) {

            case "payment_intent.succeeded": {
                try {
                    const paymentIntent = event.data.object;

                    // console.log(paymentIntent.metadata);

                    await Payment.updateOrCreate({
                        orderId: paymentIntent.metadata.orderId,
                        provider: "stripe",
                        transactionId: paymentIntent.id,
                        amount: paymentIntent.amount / 100,
                        status: "success",
                        rawResponse: paymentIntent
                    });

                    await Order.updateStatus(
                        paymentIntent.metadata.orderId,
                        "paid"
                    );
                    const orderItems = await Order.getOrderItemsById(paymentIntent.metadata.orderId);
                    console.log("Order items retrieved:", orderItems);
                    await Product.updateProductStock(orderItems);
                    console.log("Database updated");

                } catch (err) {
                    console.error("payment_intent.succeeded error:", err);
                    throw err;
                }

                break;
            }

            case "payment_intent.payment_failed": {
                const paymentIntent = event.data.object;

                await Payment.updateOrCreate({
                    orderId: paymentIntent.metadata.orderId,
                    provider: "stripe",
                    transactionId: paymentIntent.id,
                    amount: paymentIntent.amount / 100,
                    status: "failed",
                    rawResponse: paymentIntent
                });

                await Order.updateStatus(
                    paymentIntent.metadata.orderId,
                    "payment_failed"
                );

                break;
            }

            case "charge.refunded":
                console.log("Refund received");
                break;

            default:
                console.log("Unhandled event:", event.type);
        }
    }
}

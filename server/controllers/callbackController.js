import Order from "../models/Order.js";
import Payment from "../models/Payment.js";
import Product from "../models/Product.js";
import BkashStrategy from "../payments/strategies/BkashStrategy.js";

export default class CallbackController {
    static async bkashCallback(req, res) {
        try {
            console.log("Bkash callback hit");
            console.log("Method:", req.method);
            console.log("Query:", req.query);
            console.log("Body:", req.body);

            const { paymentID, status } = req.query;

            if (!paymentID) {
                return res.status(400).json({ message: "Missing bKash paymentID" });
            }

            const bkashStrategy = new BkashStrategy();
            const normalizedStatus = (status || "").toLowerCase();

            if (normalizedStatus !== "success") {
                await Payment.updateByTransactionId({
                    provider: "bkash",
                    transactionId: paymentID,
                    amount: null,
                    status: "failed",
                    rawResponse: req.query
                });

                return res.status(200).json({
                    message: "Bkash callback received",
                    status: "failed"
                });
            }

            const executeResponse = await bkashStrategy.executePayment(paymentID);
            const queryResponse = await bkashStrategy.queryPayment(paymentID);

            const orderId = queryResponse.merchantInvoiceNumber || executeResponse.merchantInvoiceNumber;
            const amount = Number(queryResponse.amount || executeResponse.amount || 0);

            await Payment.updateOrCreate({
                orderId,
                provider: "bkash",
                transactionId: paymentID,
                amount,
                status: "success",
                rawResponse: {
                    callback: req.query,
                    execute: executeResponse,
                    query: queryResponse
                }
            });

            if (orderId) {
                await Order.updateStatus(orderId, "paid");
                const orderItems = await Order.getOrderItemsById(orderId);
                await Product.updateProductStock(orderItems);
            }

            return res.status(200).json({
                message: "Bkash callback received",
                status: "success",
                paymentID
            });
        } catch (error) {
            console.error("Error processing Bkash callback:", error);
            return res.status(500).json({ message: "Failed to process Bkash callback", error });
        }
    }
}

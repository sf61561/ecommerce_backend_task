import Payment from "../../models/Payment.js";

export default class BkashStrategy {
    async createPayment(orderId, totalAmount, userId) {
        const tokenData = await this.getToken();
        const bkashToken = tokenData.id_token;

        const response = await fetch(
            "https://tokenized.sandbox.bka.sh/v1.2.0-beta/tokenized/checkout/create",
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${bkashToken}`,
                    "X-APP-Key": process.env.BKASH_APP_KEY
                },
                method: "POST",
                body: JSON.stringify({
                    mode: "0011",
                    payerReference: userId?.toString() || "01700000000",
                    callbackURL: `${process.env.BACKEND_URL}/api/payments/bkash/callback`,
                    amount: totalAmount.toString(),
                    currency: "BDT",
                    intent: "sale",
                    merchantInvoiceNumber: orderId.toString()
                })
            }
        );

        const paymentData = await response.json();
        console.log("Bkash Payment:", paymentData);

        await Payment.create({
            orderId,
            provider: "bkash",
            transactionId: paymentData.paymentID,
            amount: Number(totalAmount),
            status: "pending",
            rawResponse: paymentData
        });

        return paymentData;
    }

    async executePayment(paymentID) {
        const tokenData = await this.getToken();
        const bkashToken = tokenData.id_token;

        const response = await fetch(
            "https://tokenized.sandbox.bka.sh/v1.2.0-beta/tokenized/checkout/execute",
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${bkashToken}`,
                    "X-APP-Key": process.env.BKASH_APP_KEY
                },
                method: "POST",
                body: JSON.stringify({ paymentID })
            }
        );

        return response.json();
    }

    async queryPayment(paymentID) {
        const tokenData = await this.getToken();
        const bkashToken = tokenData.id_token;

        const response = await fetch(
            "https://tokenized.sandbox.bka.sh/v1.2.0-beta/tokenized/checkout/payment/status",
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${bkashToken}`,
                    "X-APP-Key": process.env.BKASH_APP_KEY
                },
                method: "POST",
                body: JSON.stringify({ paymentID })
            }
        );

        return response.json();
    }

    async getToken() {
        const response = await fetch(
            "https://tokenized.sandbox.bka.sh/v1.2.0-beta/tokenized/checkout/token/grant",
            {
                headers: {
                    "Content-Type": "application/json",
                    username: process.env.BKASH_USERNAME,
                    password: process.env.BKASH_PASSWORD
                },
                method: "POST",
                body: JSON.stringify({
                    app_key: process.env.BKASH_APP_KEY,
                    app_secret: process.env.BKASH_APP_SECRET
                })
            }
        );

        const tokenData = await response.json();
        console.log("Bkash Token:", tokenData);
        return tokenData;
    }
}

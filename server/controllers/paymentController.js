import PaymentService from "../payments/services/payment.service.js";

export default class PaymentController {
    static async createPayment(req, res) {
        console.log("Received payment creation request with body:", req.body);
        try {
            const payment = await PaymentService.createPayment(req.body);
            console.log("Payment created successfully:", payment);
            res.status(201).json({ message: "Payment created successfully", payment: payment });
        }
        catch (error) {
            res.status(500).json({ message: "Failed to create payment", error: error });
        }
    }
}

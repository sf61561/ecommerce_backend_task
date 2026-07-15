import Order from "../models/Order.js";


class OrderController {
    // Create a new order
    static async createOrder(req, res) {
        console.log("Received order creation request with body:", req.body);
        try {
            const newOrder = await Order.createOrder({ user_id: req.body.user_id, items: req.body.items, total_amount: req.body.total_amount });
            res.status(201).json({ message: "Order created successfully", order: newOrder });
        } catch (error) {
            res.status(500).json({ message: error });
        }
    }
    static async getOrderItemsByOrderId(req, res) {
        const { id } = req.params;
        try {
            const orderItems = await Order.getOrderItemsById(id);
            if (!orderItems || orderItems.length === 0) {
                res.status(404).json({ message: "No order items found for this order ID" });
            }
            else {
                res.status(200).json(orderItems);
            }
        } catch (error) {
            res.status(500).json({ message: "Failed to retrieve order items", error: error });
        }
    }
}

export default OrderController;
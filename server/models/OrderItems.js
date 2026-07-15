import pool from "../config/db.js";

export default class OrderItems {
    static async createOrderItems(orderId, items) {
        console.log("Creating order items for order ID:", orderId, "with items:", items);
        const orderItemsQuery = "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)";
        for (const item of items) {
            await pool.query(orderItemsQuery, [orderId, item.id, item.quantity, parseInt(item.price)]);
        }
        return orderId;
    }
    static async getOrderItemsByOrderId(orderId) {
        const query = "SELECT * FROM order_items join products on order_items.product_id = products.id WHERE order_id = $1";
        const result = await pool.query(query, [orderId]);
        return result.rows;
    }
}
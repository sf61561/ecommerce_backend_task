import pool from "../config/db.js";
import OrderItems from "./OrderItems.js";

export default class Order{
    static async createOrder(data){
        console.log("Creating order with data:", data);
        const query = "INSERT INTO orders (user_id, total_amount) VALUES ($1, $2) RETURNING *";
        const result = await pool.query(query, [data.user_id, data.total_amount]);
        console.log("Order creation result:", result.rows[0]);
        const orderId = result.rows[0].id;
        console.log("Order created with ID:", orderId);
        await OrderItems.createOrderItems(orderId, data.items);
        return orderId;
    }
    static async getOrderItemsById(id){
        return await OrderItems.getOrderItemsByOrderId(id);
    }
    static async updateStatus(orderId, status) {
        const query = `
            UPDATE orders
            SET
                status = $1,
                updated_at = NOW()
            WHERE id = $2
        `;

        await pool.query(query, [status, orderId]);
    }
}
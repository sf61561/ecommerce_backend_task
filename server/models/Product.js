import pool from "../config/db.js";

export default class Product{
    static async createProduct(data){
        const query = "INSERT INTO products (name, description, sku, price, stock) VALUES ($1, $2, $3, $4, $5) RETURNING *";
        const result = await pool.query(query, [data.name, data.description, data.sku, data.price, data.stock]);
        return result[0];
    }
    static async getAllProducts(){
        const query = "SELECT * FROM products";
        const result = await pool.query(query);
        return result.rows;
    }
    static async getProductLength(){
        const query = "SELECT COUNT(*) FROM products";
        const result = await pool.query(query);
        return parseInt(result.rows[0].count, 10);
    }
    static async updateProduct(data){
        const query = "UPDATE products SET name = $1, description = $2, sku = $3, price = $4, stock = $5, category_id = $6 WHERE id = $7 RETURNING *";
        const result = await pool.query(query, [data.name, data.description, data.sku, data.price, data.stock, data.category_id, data.id]);
        return result.rows[0];
    }
    static async deleteProduct(id){
        const query = "DELETE FROM products WHERE id = $1";
        await pool.query(query, [id]);
    }
}
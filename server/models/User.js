import pool from "../config/db.js";
import bcrypt from "bcrypt";

class User{
    static async createUser(full_name,email,password){
        // Logic to create a new user in the database
        const result = await pool.query(
            "INSERT INTO users (full_name, email, password) VALUES ($1, $2, $3) RETURNING *",
            [full_name, email, password]
        );
        return result.rows[0];
    }
    static async loginUser(email,password){
        // Logic to authenticate a user and log them in
        const query = "SELECT * FROM users WHERE email = $1";
        const result = await pool.query(query, [email]);
        if(result.rows.length === 0) return null;
        const user = result.rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return null;
        delete user.password;
        delete user.refresh_token;
        return { ...user };
    }
    static async save_refresh_token(userId, refreshToken){
        // Logic to generate a new access token using the refresh token
        const query = "UPDATE users SET refresh_token = $1 WHERE id = $2 RETURNING *";
        await pool.query(query, [refreshToken, userId]);
    }
    static async findById(id){
        const result = await pool.query(
            "SELECT id, full_name, email, role, created_at, updated_at FROM users WHERE id = $1",
            [id]
        );
        if(result.rows.length === 0) return null;
        const user = result.rows[0];
        delete user.password;
        return { ...user };
    }
    static async findByIdWithRefreshToken(id) {
        const result = await pool.query(
            "SELECT * FROM users WHERE id = $1",
            [id]
        );

        return result.rows[0] || null;
    }
    static async findallUsers() {
        const result = await pool.query(
            "SELECT id, full_name, email, created_at, updated_at FROM users where role = 'user' order by id asc"
        );
        return result.rows;
    }
    static async getUserLength() {
        const result = await pool.query("SELECT COUNT(*) FROM users");
        return parseInt(result.rows[0].count, 10);
    }
    static async logoutUser(refreshToken) {
        // Logic to log out a user
        const query = "UPDATE users SET refresh_token = NULL WHERE refresh_token = $1";
        const result = await pool.query(query, [refreshToken]);
    }
}

export default User;
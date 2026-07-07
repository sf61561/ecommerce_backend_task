import pool from "../config/db.js";
import { access_token, refresh_token } from "../utils/generate_token.js";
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
        return { user, accessToken, refreshToken };
    }
    logoutUser(){
        // Logic to log out a user
    }
}

export default User;
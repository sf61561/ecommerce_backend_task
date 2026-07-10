import bcrypt from "bcrypt";
import User from "../models/User.js";
import { access_token, refresh_token } from "../utils/generate_token.js";
import  jwt  from "jsonwebtoken";

export default class UserController {
    static async createUser(req, res){
        const { full_name, email, password } = req.body;
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await User.createUser(full_name, email, hashedPassword);
            res.status(201).json({ message: "User created successfully" });
        }
        catch (error) {
            if (error.code === '23505') res.status(409).json({ message: "Email already exists" });
            else res.status(500).json({ message: error.message });
        }
    }

    static async loginUser(req, res){
        const { email, password } = req.body;
        try {
            const user = await User.loginUser(email, password);
            if (!user) return res.status(401).json({ message: "Invalid email or password" });
            else {
                console.log(user);
                const refreshToken = refresh_token(user);
                const accessToken = access_token(user);
                await User.save_refresh_token(user.id, refreshToken); 
                res.cookie("refresh_token", refreshToken, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "lax", 
                    maxAge: 7 * 24 * 60 * 60 * 1000, // 1 day
                });
                res.status(200).json({ message: "Login successful", user, access_token: `Bearer ${accessToken}` });
            }
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async refreshAccessToken(req, res){
        const refreshToken = req.cookies.refresh_token;
        if (!refreshToken) {
            return res.status(204).json({
                message: "Refresh token not found",
            });
        }
        const decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET
        );
        const user = await User.findByIdWithRefreshToken(decoded.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        if (user.refresh_token !== refreshToken) {
            return res.status(403).json({
                message: "Invalid refresh token",
            });
        }
        const newAccessToken = access_token(user);
        return res.status(200).json({
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
            },
            access_token: `Bearer ${newAccessToken}`,
        });
    };
    static async getAllUsers(req, res) {
        try {
            const users = await User.findallUsers();
            res.status(200).json(users);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    static async getTotalUsers(req, res) {
        try {
            const length = await User.getUserLength();
            res.status(200).json({ length });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    static async logoutUser(req, res) {
        try {
            const refreshToken = req.cookies.refresh_token;

            if (refreshToken) {
            await User.logoutUser(refreshToken); // Update DB using refresh token
            }
            res.clearCookie("refresh_token");
            res.status(200).json({ message: "Logout successfully" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}
    

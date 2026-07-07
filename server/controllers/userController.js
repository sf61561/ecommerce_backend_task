import bcrypt from "bcrypt";
import User from "../models/User.js";

export const createUser = async (req, res) => {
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

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.loginUser(email, password);
        if (!user) return res.status(401).json({ message: "Invalid email or password" });
        res.status(200).json({ message: "Login successful", user });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const access_token = (user) => {
    const token = jwt.sign(
        { id: user.id, full_name: user.full_name, email: user.email, role: user.role },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: '15m' }
    );
    return token;
}

export const refresh_token = (user) => {
    const token = jwt.sign(
        { id: user.id, full_name: user.full_name, email: user.email, role: user.role },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: '7d' }
    );
    return token;
}

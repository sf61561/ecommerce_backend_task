import bcrypt from "bcrypt";
import pool from "../config/db.js";

async function seedAdmin() {
    try {
        const fullName = process.env.SEED_ADMIN_NAME || "Admin User";
        const email = process.env.SEED_ADMIN_EMAIL || "admin@example.com";
        const password = process.env.SEED_ADMIN_PASSWORD || "admin12345";

        const existingAdmin = await pool.query(
            "SELECT id FROM users WHERE email = $1",
            [email]
        );

        const hashedPassword = await bcrypt.hash(password, 10);

        if (existingAdmin.rows.length > 0) {
            await pool.query(
                `
                UPDATE users
                SET
                    full_name = $1,
                    password = $2,
                    role = 'admin',
                    updated_at = NOW()
                WHERE email = $3
                `,
                [fullName, hashedPassword, email]
            );

            console.log(`Admin user updated: ${email}`);
        } else {
            await pool.query(
                `
                INSERT INTO users (full_name, email, password, role)
                VALUES ($1, $2, $3, 'admin')
                `,
                [fullName, email, hashedPassword]
            );

            console.log(`Admin user created: ${email}`);
        }
    } catch (error) {
        console.error("Failed to seed admin user:", error);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

seedAdmin();

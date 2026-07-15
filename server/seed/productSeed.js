import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import pool from "../config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedProducts() {
    try {
        const productsPath = path.join(__dirname, "products.json");
        const fileContents = await readFile(productsPath, "utf-8");
        const products = JSON.parse(fileContents);

        for (const product of products) {
            const existingProduct = await pool.query(
                "SELECT id FROM products WHERE sku = $1",
                [product.sku]
            );

            if (existingProduct.rows.length > 0) {
                await pool.query(
                    `
                    UPDATE products
                    SET
                        name = $1,
                        description = $2,
                        price = $3,
                        stock = $4,
                        updated_at = NOW()
                    WHERE sku = $5
                    `,
                    [
                        product.name,
                        product.description,
                        product.price,
                        product.stock,
                        product.sku
                    ]
                );
                continue;
            }

            await pool.query(
                `
                INSERT INTO products (name, description, sku, price, stock)
                VALUES ($1, $2, $3, $4, $5)
                `,
                [
                    product.name,
                    product.description,
                    product.sku,
                    product.price,
                    product.stock
                ]
            );
        }

        console.log("Sample products seeded successfully.");
    } catch (error) {
        console.error("Failed to seed products:", error);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

seedProducts();

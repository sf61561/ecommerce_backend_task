import pool from "../config/db.js";



async function seedProducts() {
  try {
    for (const product of products) {
      await pool.query(
        `
        INSERT INTO products
        (name, description, sku, price, stock)
        VALUES ($1, $2, $3, $4, $5)
        `,
        [
          product.name,
          product.description,
          product.sku,
          product.price,
          product.stock,
        ]
      );
    }

    console.log("Products seeded successfully.");
  } catch (error) {
    console.error(error);
  } finally {
    await pool.end();
  }
}

seedProducts();
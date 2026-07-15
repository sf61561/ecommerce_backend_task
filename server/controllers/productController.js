import Product from "../models/Product.js";

export default class ProductController {
    static async createProduct(req, res) { // Log the request body for debugging
        try{
            const result = await Product.createProduct(req.body);
            console.log("Product creation result:", result); // Log the result for debugging
            if (result) {
                res.status(201).json({ message: "Product created successfully", product: result });
            } 
        }
        catch (error) {
            if(error.code === '23505') {
                res.status(409).json({ message: "Product with this SKU already exists" });
            }
            res.status(500).json({ message: "Failed to create product" });
        }
    }
    static async getAllProducts(req, res) {
        try {
            const products = await Product.getAllProducts();
            res.status(200).json(products);
        } catch (error) {
            res.status(500).json({ message: "Failed to retrieve products" });
        }
    }
    static async getProductById(req, res) {
        const { id } = req.params;
        try {
            const product = await Product.getProductById(id);
            if (!product) {
                res.status(404).json({ message: "Product not found" });
            } else {
                res.status(200).json(product);
            }
        } catch (error) {
            res.status(500).json({ message: "Failed to retrieve product" });
        }
    }
    static async getProductLength(req, res) {
        try {
            const length = await Product.getProductLength();
            res.status(200).json({ length });
        } catch (error) {
            res.status(500).json({ message: "Failed to retrieve product length" });
        }
    }
    static async updateProduct(req, res) {
        const { id } = req.params;
        const data = { ...req.body, id };
        try {
            const updatedProduct = await Product.updateProduct(data);
            res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
        } catch (error) {
            res.status(500).json({ message: "Failed to update product" });
        }
    }
    static async updateProductStock(req, res) {
        const { id } = req.params;
        const { stock } = req.body;
        try {
            const updatedProduct = await Product.updateProductStock(id, stock);
            res.status(200).json({ message: "Product stock updated successfully", product: updatedProduct });
        }
        catch (error) {
            res.status(500).json({ message: "Failed to update product stock" });
        }
    }
    static async deleteProduct(req, res) {
        const { id } = req.params;
        try {
            await Product.deleteProduct(id);
            res.status(200).json({ message: "Product deleted successfully" });
        }
        catch (error) {
            res.status(500).json({ message: "Failed to delete product" });
        }
    }
}
import pool from "../config/db.js";

class Category{
    static async createCategory(req, res){
        try{
            const { name , slug, description, parentCategoryId } = req.body;
            const query = "INSERT INTO categories (name, slug, description, parent_id) VALUES ($1, $2, $3, $4) RETURNING *";
            const result = await pool.query(query, [name, slug, description, parentCategoryId]);
            res.status(201).json({ message: "Category created successfully", category: result.rows[0] });
        }
        catch (error) {
            if(error.code === '23505') {
                res.status(409).json({ message: "Category with this name already exists" });
            }
            res.status(500).json({ message: "Failed to create category" });
        }
    }
    static async getAllCategories(req, res){
        try{
            const query = "SELECT * FROM categories";
            const result = await pool.query(query);
            res.status(200).json(result.rows);
        }
        catch (error) {
            res.status(500).json({ message: "Failed to retrieve categories" });
        }
    }
    static async getCategorybyId(req, res){
        try{
            const { id } = req.params;
            const query = "SELECT * FROM categories WHERE id = $1";
            const result = await pool.query(query, [id]);
            if(result.rows.length === 0){
                res.status(404).json({ message: "Category not found" });
            }
            else{
                res.status(200).json(result.rows[0]);
            }
        }
        catch (error) {
            res.status(500).json({ message: "Failed to retrieve category" });
        }
    }
}

export default Category;
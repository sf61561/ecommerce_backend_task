import Category from "../models/Category.js";

class CategoryController {
    static async createCategory(req, res) {
        await Category.createCategory(req, res);
    }
    static async getAllCategories(req, res) {
        await Category.getAllCategories(req, res);
    }
    static async getCategorybyId(req, res) {
        await Category.getCategorybyId(req, res);
    }
}

export default CategoryController;
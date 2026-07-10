import express from 'express';
import CategoryController from '../controllers/categoryController.js';

const router = express.Router();

router.post('/create-category', CategoryController.createCategory);
router.get('/categories', CategoryController.getAllCategories);
router.get('/categories/:id', CategoryController.getCategorybyId);

export default router;
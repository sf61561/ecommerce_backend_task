import express from 'express';
import ProductController from '../controllers/productController.js';

const router = express.Router();

router.post('/create-product', ProductController.createProduct);
router.get('/products', ProductController.getAllProducts); 
router.get('/products/length', ProductController.getProductLength);
router.put('/products/:id', ProductController.updateProduct);
router.delete('/products/:id', ProductController.deleteProduct);

export default router;
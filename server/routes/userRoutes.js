import express from 'express';
import UserController from '../controllers/userController.js';

const router = express.Router();

router.post('/register', UserController.createUser);
router.post('/login', UserController.loginUser);
router.post("/refresh", UserController.refreshAccessToken);
router.post("/logout", UserController.logoutUser); 
router.get("/users", UserController.getAllUsers);
router.get("/users/length", UserController.getTotalUsers);

export default router;
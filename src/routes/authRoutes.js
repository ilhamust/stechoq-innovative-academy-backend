// src/routes/authRoutes.js - ES6 Modules
import express from 'express';
import AuthController from '../controllers/authController.js';
import AuthMiddleware from '../middleware/auth.js';
const router = express.Router();
// Public routes
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
// Protected route
router.get('/me', AuthMiddleware.authenticate, AuthController.getProfile);
export default router;
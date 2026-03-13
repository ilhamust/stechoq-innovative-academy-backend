// src/routes/productRoutes.js - ES6 Modules
import express from 'express';
import ProductController from '../controllers/productController.js';
import AuthMiddleware from '../middleware/auth.js';
const router = express.Router();
// Public routes
router.get('/', ProductController.getAll);
router.get('/:id', ProductController.getById);
// Protected routes (perlu token)
router.post('/', AuthMiddleware.authenticate, ProductController.create);
router.put('/:id', AuthMiddleware.authenticate, ProductController.update);
router.delete('/:id', AuthMiddleware.authenticate, ProductController.delete);
export default router;
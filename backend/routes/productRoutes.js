import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import {
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
  getProductById,
} from '../controllers/productController.js';
const router = express.Router();
router.get('/', getProducts);
router.get('/:id', getProductById);

// ADMIN ONLY
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

export default router;

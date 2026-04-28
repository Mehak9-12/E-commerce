import express from 'express';
import {
  registerUser,
  loginUser,
  updateUserProfile,
} from '../controllers/userController.js';
import { forgotPassword } from '../controllers/forgotController.js';
import { resetPassword } from '../controllers/resetController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, (req, res) => {
  res.send(`Welcome to your profile, ${req.user.name}`);
});
router.put('/profile', protect, updateUserProfile);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);
export default router;

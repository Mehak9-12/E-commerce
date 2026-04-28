import User from '../models/userModel.js';
import crypto from 'crypto';
import { Resend } from 'resend';
export const resetPassword = async (req, res) => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const token = req.params.token;

  // hash token
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      message: 'Token invalid or expired',
    });
  }

  const { password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    return res.status(400).json({
      message: 'Passwords do not match',
    });
  }

  user.password = password;

  // clear fields
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;

  await user.save();

  res.json({ message: 'Password reset successful' });
};

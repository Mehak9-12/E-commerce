import User from '../models/userModel.js';
import { Resend } from 'resend';
export const forgotPassword = async (req, res) => {
  try {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('API KEY STILL NOT LOADED');
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });
    const resetURL = `http://localhost:3000/reset-password/${resetToken}`;
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Password Reset',
      html: `<p>Click below to reset password:</p>
             <a href="${resetURL}">Reset Password</a>`,
    });
    res.json({ message: 'Reset email sent' });
  } catch (error) {
    console.log('REAL ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};

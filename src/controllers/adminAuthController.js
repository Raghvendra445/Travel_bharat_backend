import jwt from 'jsonwebtoken';
import { AdminUser } from '../models/index.js';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

export const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new AppError('Email and password are required.', 400);
    }

    const admin = await AdminUser.findOne({ email: email.toLowerCase().trim() }).select('+passwordHash');
    if (!admin || !admin.isActive) {
      throw new AppError('Invalid email or password.', 401);
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      throw new AppError('Invalid email or password.', 401);
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = jwt.sign({ id: admin._id, role: admin.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getAdminProfile = async (req, res) => {
  res.json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
};

export const updateAdminPassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8) {
      throw new AppError('Current password and a new password (min 8 chars) are required.', 400);
    }

    const admin = await AdminUser.findById(req.admin._id).select('+passwordHash');
    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      throw new AppError('Current password is incorrect.', 400);
    }

    admin.passwordHash = await AdminUser.hashPassword(newPassword);
    await admin.save();

    res.json({ success: true, message: 'Password updated successfully.' });
  } catch (err) {
    next(err);
  }
};

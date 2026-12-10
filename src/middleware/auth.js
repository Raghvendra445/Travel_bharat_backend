import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';
import { env } from '../config/env.js';
import { AppError } from './errorHandler.js';

export const requireAdminAuth = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      throw new AppError('Authentication required. Provide a valid Bearer token.', 401);
    }

    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, env.jwtSecret);
    const admin = await AdminUser.findById(decoded.id);

    if (!admin || !admin.isActive) {
      throw new AppError('Admin account not found or deactivated.', 401);
    }

    req.admin = admin;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired authentication token.', 401));
    }
    return next(err);
  }
};

import { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Tourist } from '../models/Tourist.js';
import { sendError, sendSuccess } from '../utils/response.js';

export const registerValidators = [
  body('name').isString().notEmpty(),
  body('kycHash').isString().notEmpty(),
  body('phone').optional().isString(),
  body('email').optional().isEmail(),
  body('walletAddress').optional().isString(),
];

export async function register(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });

  const { name, kycHash, phone, email, walletAddress, itinerary, emergencyContacts } = req.body;
  try {
    const tourist = await Tourist.create({ name, kycHash, walletAddress, itinerary: itinerary || [], emergencyContacts: emergencyContacts || [] });
    // Optionally create a user account for tourist login via email
    let token: string | null = null;
    if (email) {
      const passwordHash = await bcrypt.hash(kycHash, 10); // demo: not for production
      const user = await User.create({ email, passwordHash, role: 'tourist' });
      token = jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    }
    return sendSuccess(res, { tourist, token }, 'Registered');
  } catch (e: any) {
    return sendError(res, e.message || 'Registration failed', 400);
  }
}

export const loginValidators = [
  body('email').isEmail(),
  body('password').isString().notEmpty()
];

export async function login(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return sendError(res, 'Invalid credentials', 401);
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return sendError(res, 'Invalid credentials', 401);
  const token = jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  return sendSuccess(res, { token }, 'Logged in');
}



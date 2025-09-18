import { Request, Response } from 'express';
import { body, param, validationResult } from 'express-validator';
import { Tourist } from '../models/Tourist.js';
import { sendError, sendSuccess } from '../utils/response.js';

export const createTouristValidators = [
  body('name').isString().notEmpty(),
  body('kycHash').isString().notEmpty(),
  body('walletAddress').optional().isString(),
];

export async function createTourist(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });
  try {
    const tourist = await Tourist.create(req.body);
    return sendSuccess(res, tourist, 'Tourist created', 201);
  } catch (e: any) {
    return sendError(res, e.message || 'Create failed', 400);
  }
}

export const getTouristValidators = [param('id').isMongoId()];

export async function getTourist(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });
  const { id } = req.params;
  const tourist = await Tourist.findById(id);
  if (!tourist) return sendError(res, 'Not found', 404);
  return sendSuccess(res, tourist);
}



import { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { Tourist } from '../models/Tourist.js';
import { sendError, sendSuccess } from '../utils/response.js';
import { mintTouristOnChain } from '../services/blockchainService.js';

export const mintValidators = [
  body('touristId').isMongoId()
];

export async function mintTourist(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });
  const { touristId } = req.body;
  const tourist = await Tourist.findById(touristId);
  if (!tourist) return sendError(res, 'Tourist not found', 404);
  try {
    const result = await mintTouristOnChain(tourist);
    return sendSuccess(res, result, 'Minted on-chain');
  } catch (e: any) {
    return sendError(res, e.message || 'Mint failed', 500);
  }
}



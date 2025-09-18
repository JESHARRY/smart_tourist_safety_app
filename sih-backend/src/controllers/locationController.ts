import { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { LocationUpdate } from '../models/LocationUpdate.js';
import { Tourist } from '../models/Tourist.js';
import { sendError, sendSuccess } from '../utils/response.js';

export const locationValidators = [
  body('touristId').isMongoId(),
  body('lat').isFloat({ min: -90, max: 90 }),
  body('lon').isFloat({ min: -180, max: 180 }),
  body('timestamp').optional().isISO8601().toDate(),
  body('speed').optional().isFloat({ min: 0 }),
  body('source').optional().isIn(['mobile','iot']),
  body('battery').optional().isFloat({ min: 0, max: 100 }),
];

export async function createLocation(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });
  const { touristId, lat, lon, timestamp, speed, source = 'mobile', battery } = req.body;
  const tourist = await Tourist.findById(touristId);
  if (!tourist) return sendError(res, 'Tourist not found', 404);
  const doc = await LocationUpdate.create({ touristId, lat, lon, timestamp: timestamp || new Date(), speed, source, battery });
  return sendSuccess(res, doc, 'Location saved', 201);
}



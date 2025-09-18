import { Request, Response } from 'express';
import { body, query, validationResult } from 'express-validator';
import { Alert } from '../models/Alert.js';
import { Tourist } from '../models/Tourist.js';
import { sendError, sendSuccess } from '../utils/response.js';

export const panicValidators = [
  body('touristId').isMongoId(),
  body('lat').optional().isFloat({ min: -90, max: 90 }),
  body('lon').optional().isFloat({ min: -180, max: 180 }),
  body('message').optional().isString(),
  body('type').optional().isIn(['panic','geofence'])
];

export async function createPanic(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });
  const { touristId, lat, lon, message, type } = req.body;
  const tourist = await Tourist.findById(touristId);
  if (!tourist) return sendError(res, 'Tourist not found', 404);
  const alert = await Alert.create({ touristId, type: (type || 'panic'), message, lat, lon });
  return sendSuccess(res, alert, 'Alert created', 201);
}

export const listAlertsValidators = [
  query('status').optional().isIn(['active','resolved'])
];

export async function listAlerts(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return sendError(res, 'Validation error', 422, { errors: errors.array() });
  const { status } = req.query as { status?: string };
  const filter: any = {};
  if (status) filter.status = status;
  const alerts = await Alert.find(filter).sort({ createdAt: -1 }).limit(200);
  return sendSuccess(res, alerts);
}



import { Response } from 'express';

export function sendSuccess(res: Response, data: unknown, message = 'OK', status = 200) {
  return res.status(status).json({ success: true, data, message });
}

export function sendError(res: Response, message = 'Error', status = 400, data?: unknown) {
  return res.status(status).json({ success: false, data, message });
}



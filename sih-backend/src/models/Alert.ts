import mongoose, { Schema, Document, Types } from 'mongoose';

export type AlertType = 'panic' | 'anomaly' | 'geofence' | 'missing';
export type AlertStatus = 'active' | 'resolved';

export interface IAlert extends Document {
  touristId: Types.ObjectId;
  type: AlertType;
  message?: string;
  lat?: number;
  lon?: number;
  status: AlertStatus;
  createdAt: Date;
  updatedAt: Date;
}

const AlertSchema = new Schema<IAlert>({
  touristId: { type: Schema.Types.ObjectId, ref: 'Tourist', required: true, index: true },
  type: { type: String, enum: ['panic','anomaly','geofence','missing'], required: true },
  message: { type: String },
  lat: { type: Number },
  lon: { type: Number },
  status: { type: String, enum: ['active','resolved'], default: 'active', index: true }
}, { timestamps: true });

AlertSchema.index({ touristId: 1, createdAt: -1 });

export const Alert = mongoose.model<IAlert>('Alert', AlertSchema);



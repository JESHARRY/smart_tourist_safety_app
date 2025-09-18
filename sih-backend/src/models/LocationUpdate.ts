import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ILocationUpdate extends Document {
  touristId: Types.ObjectId;
  lat: number;
  lon: number;
  timestamp: Date;
  speed?: number;
  source: 'mobile' | 'iot';
  battery?: number;
}

const LocationUpdateSchema = new Schema<ILocationUpdate>({
  touristId: { type: Schema.Types.ObjectId, ref: 'Tourist', required: true, index: true },
  lat: { type: Number, required: true },
  lon: { type: Number, required: true },
  timestamp: { type: Date, required: true, index: true },
  speed: { type: Number },
  source: { type: String, enum: ['mobile', 'iot'], required: true },
  battery: { type: Number }
}, { timestamps: true });

LocationUpdateSchema.index({ touristId: 1, timestamp: -1 });

export const LocationUpdate = mongoose.model<ILocationUpdate>('LocationUpdate', LocationUpdateSchema);



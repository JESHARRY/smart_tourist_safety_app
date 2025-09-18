import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ITrip extends Document {
  touristId: Types.ObjectId;
  startDate: Date;
  endDate?: Date;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TripSchema = new Schema<ITrip>({
  touristId: { type: Schema.Types.ObjectId, ref: 'Tourist', required: true, index: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  description: { type: String }
}, { timestamps: true });

TripSchema.index({ touristId: 1, startDate: -1 });

export const Trip = mongoose.model<ITrip>('Trip', TripSchema);



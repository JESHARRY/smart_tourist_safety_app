import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IItineraryItem {
  lat: number;
  lon: number;
  label?: string;
  from?: Date;
  to?: Date;
}

export interface IEmergencyContact {
  name: string;
  phone: string;
}

export interface ITourist extends Document {
  name: string;
  kycHash: string;
  itinerary: IItineraryItem[];
  emergencyContacts: IEmergencyContact[];
  walletAddress?: string;
  safetyScore: number;
  createdAt: Date;
  updatedAt: Date;
}

const ItinerarySchema = new Schema<IItineraryItem>({
  lat: { type: Number, required: true },
  lon: { type: Number, required: true },
  label: { type: String },
  from: { type: Date },
  to: { type: Date }
}, { _id: false });

const EmergencyContactSchema = new Schema<IEmergencyContact>({
  name: { type: String, required: true },
  phone: { type: String, required: true }
}, { _id: false });

const TouristSchema = new Schema<ITourist>({
  name: { type: String, required: true },
  kycHash: { type: String, required: true, index: true },
  itinerary: { type: [ItinerarySchema], default: [] },
  emergencyContacts: { type: [EmergencyContactSchema], default: [] },
  walletAddress: { type: String },
  safetyScore: { type: Number, default: 100 }
}, { timestamps: true });

export const Tourist = mongoose.model<ITourist>('Tourist', TouristSchema);



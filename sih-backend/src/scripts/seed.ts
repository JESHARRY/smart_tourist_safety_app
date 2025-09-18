import dotenv from 'dotenv';
dotenv.config();

import { connectToDatabase } from '../config/db.js';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { Tourist } from '../models/Tourist.js';

async function run() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/sih';
  await connectToDatabase(uri);

  await User.deleteMany({});
  await Tourist.deleteMany({});

  const adminPassword = await bcrypt.hash('admin123', 10);
  await User.create({ email: 'admin@sih.local', passwordHash: adminPassword, role: 'admin' });

  const tourists = await Tourist.insertMany([
    { name: 'Alice', kycHash: 'hash_alice', itinerary: [], emergencyContacts: [{ name: 'Bob', phone: '9999999999' }] },
    { name: 'Charlie', kycHash: 'hash_charlie', itinerary: [], emergencyContacts: [{ name: 'Dana', phone: '8888888888' }] }
  ]);

  console.log('Seeded admin and tourists:', tourists.map(t => t.name));
  await mongoose.connection.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});



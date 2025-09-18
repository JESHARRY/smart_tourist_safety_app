import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import apiRoutes from './routes/index.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan(process.env.LOG_LEVEL || 'dev'));

app.get('/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok' }, message: 'healthy' });
});

app.use('/api', apiRoutes);

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sih';

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();



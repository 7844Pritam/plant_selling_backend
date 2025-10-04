import mongoose from 'mongoose';
import logger from '../utils/logger.js';

export async function connectDB(){
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/plantdb';
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  logger.info('MongoDB connected');
}

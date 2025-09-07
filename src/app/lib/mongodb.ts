// app/lib/mongodb.ts
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('❌ MONGODB_URI is missing in environment variables');
}

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: 'windsurf', // make sure this matches your cluster DB name!
    });
    isConnected = true;
    console.log('✅ MongoDB connected successfully!');
  } catch (err: unknown) {
    console.error('❌ MongoDB connection failed:', err);
    throw err;
  }
}

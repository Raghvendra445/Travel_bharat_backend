import mongoose from 'mongoose';
import { env } from './env.js';

const LOCAL_FALLBACK_URI = 'mongodb://127.0.0.1:27017/travelbharat';

export const connectDB = async () => {
  mongoose.set('strictQuery', true);
  try {
    const conn = await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[MongoDB] Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB] Primary connection failed: ${error.message}`);

    if (env.nodeEnv !== 'production' && env.mongodbUri !== LOCAL_FALLBACK_URI) {
      try {
        console.warn(`[MongoDB] Falling back to local database: ${LOCAL_FALLBACK_URI}`);
        const localConn = await mongoose.connect(LOCAL_FALLBACK_URI, {
          serverSelectionTimeoutMS: 5000,
        });
        console.log(
          `[MongoDB] Connected (local fallback): ${localConn.connection.host}/${localConn.connection.name}`
        );
        return localConn;
      } catch (fallbackErr) {
        console.error(`[MongoDB] Local fallback failed: ${fallbackErr.message}`);
      }
    }

    throw error;
  }
};

export const getDbState = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
};

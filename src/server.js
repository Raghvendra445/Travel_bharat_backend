
import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import mongoose from 'mongoose';

const startServer = async () => {
  try {
    // Connect to MongoDB before accepting requests
    await connectDB();

    const server = app.listen(env.port, '0.0.0.0', () => {
      console.log(
        `[TravelBharat] Server running in ${env.nodeEnv} mode on port ${env.port}`
      );
    });

    const shutdown = async (signal) => {
      console.log(
        `[TravelBharat] Received ${signal}. Closing server gracefully...`
      );

      server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

  } catch (error) {
    console.error(
      '[TravelBharat] Server startup failed:',
      error.message
    );

    process.exit(1);
  }
};

startServer();

import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';

const startServer = async () => {
  try {
    await connectDB();
  } catch (_err) {
    console.warn(
      '[TravelBharat] Starting API server without active MongoDB connection. Ensure MongoDB is running before querying database routes.'
    );
  }

  const server = app.listen(env.port, '127.0.0.1', () => {
    console.log(`[TravelBharat] Server running in ${env.nodeEnv} mode at http://127.0.0.1:${env.port}`);
  });

  const shutdown = (signal) => {
    console.log(`[TravelBharat] Received ${signal}. Closing server gracefully...`);
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer();

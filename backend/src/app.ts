import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { env } from './config/env';
import { apiRouter } from './routes';
import { rateLimiter } from './middlewares/rateLimit.middleware';
import { notFoundHandler } from './middlewares/notFound.middleware';
import { errorHandler } from './middlewares/error.middleware';

export function createApp(): Application {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin, credentials: true }));
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: true, limit: '100kb' }));
  app.use(rateLimiter);

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'athc-backend' });
  });

  app.use('/api', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

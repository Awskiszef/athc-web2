import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';

import { AppError } from '../utils/AppError';
import { env } from '../config/env';

const prismaErrorMap: Record<string, { status: number; error: string }> = {
  P2025: { status: 404, error: 'Record not found' },
  P2002: { status: 409, error: 'Unique constraint violation' },
  P2003: { status: 422, error: 'Foreign key constraint violation' },
  P2014: { status: 422, error: 'Relation violation' },
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ZodError) {
    res.status(422).json({
      error: 'ValidationError',
      details: err.flatten(),
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const mapped = prismaErrorMap[err.code];
    if (mapped) {
      res.status(mapped.status).json({
        error: mapped.error,
        ...(env.nodeEnv === 'development' ? { code: err.code, meta: err.meta } : {}),
      });
      return;
    }
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    res.status(422).json({ error: 'Invalid data provided' });
    return;
  }

  // eslint-disable-next-line no-console
  console.error(err);

  res.status(500).json({
    error: 'InternalServerError',
    ...(env.nodeEnv === 'development' && err instanceof Error ? { message: err.message } : {}),
  });
}

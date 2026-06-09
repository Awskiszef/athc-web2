import { AppError } from './AppError';

export function ensureFound<T>(entity: T | null, entityName: string): T {
  if (!entity) {
    throw new AppError(`${entityName} not found`, 404);
  }
  return entity;
}

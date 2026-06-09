import { AppError } from '../../utils/AppError';

describe('AppError', () => {
  it('creates an error with default status 500 and isOperational true', () => {
    const err = new AppError('Something went wrong');
    expect(err.message).toBe('Something went wrong');
    expect(err.statusCode).toBe(500);
    expect(err.isOperational).toBe(true);
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(AppError);
  });

  it('accepts a custom status code', () => {
    const err = new AppError('Not found', 404);
    expect(err.statusCode).toBe(404);
    expect(err.isOperational).toBe(true);
  });

  it('accepts isOperational = false for programming errors', () => {
    const err = new AppError('fatal', 500, false);
    expect(err.isOperational).toBe(false);
  });

  it('preserves stack trace', () => {
    const err = new AppError('test');
    expect(err.stack).toBeDefined();
  });
});

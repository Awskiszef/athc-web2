import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { errorHandler } from '../../middlewares/error.middleware';
import { AppError } from '../../utils/AppError';

describe('errorHandler middleware', () => {
  let mockReq: Partial<Request>;
  let mockRes: {
    status: jest.Mock;
    json: jest.Mock;
  };
  let mockNext: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    mockReq = {};
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    mockNext = jest.fn();
  });

  it('handles ZodError with 422 status', () => {
    const zodError = new ZodError([
      {
        code: 'invalid_type',
        expected: 'string',
        received: 'number',
        path: ['body', 'email'],
        message: 'Expected string, received number',
      },
    ]);

    errorHandler(zodError, mockReq as Request, mockRes as unknown as Response, mockNext);
    expect(mockRes.status).toHaveBeenCalledWith(422);
    expect(mockRes.json).toHaveBeenCalledWith(
      expect.objectContaining({ error: 'ValidationError' }),
    );
  });

  it('handles AppError with its statusCode', () => {
    const appError = new AppError('Forbidden', 403);
    errorHandler(appError, mockReq as Request, mockRes as unknown as Response, mockNext);
    expect(mockRes.status).toHaveBeenCalledWith(403);
    expect(mockRes.json).toHaveBeenCalledWith({ error: 'Forbidden' });
  });

  it('handles unknown errors with 500 status', () => {
    const unknownError = new Error('Something unexpected');
    errorHandler(unknownError, mockReq as Request, mockRes as unknown as Response, mockNext);
    expect(mockRes.status).toHaveBeenCalledWith(500);
    expect(mockRes.json).toHaveBeenCalledWith(
      expect.objectContaining({ error: 'InternalServerError' }),
    );
  });

  it('does not include error message when NODE_ENV is not development', () => {
    // Jest sets NODE_ENV=test, so message should NOT be included
    const unknownError = new Error('secret info');
    errorHandler(unknownError, mockReq as Request, mockRes as unknown as Response, mockNext);
    expect(mockRes.json).toHaveBeenCalledWith({ error: 'InternalServerError' });
  });
});

import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';
import { validate } from '../../middlewares/validate.middleware';

describe('validate middleware', () => {
  let mockRes: Partial<Response>;
  let mockNext: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    mockRes = {};
    mockNext = jest.fn();
  });

  const schema = z.object({
    body: z.object({
      email: z.string().email(),
      password: z.string().min(8),
    }),
  });

  it('passes validation and assigns parsed body to req.body', () => {
    const mockReq = {
      body: { email: 'test@example.com', password: 'longpassword' },
      query: {},
      params: {},
    } as unknown as Request;

    const middleware = validate(schema);
    middleware(mockReq, mockRes as Response, mockNext);

    expect(mockNext).toHaveBeenCalled();
    expect(mockReq.body).toEqual({ email: 'test@example.com', password: 'longpassword' });
  });

  it('throws ZodError for invalid body', () => {
    const mockReq = {
      body: { email: 'invalid', password: 'short' },
      query: {},
      params: {},
    } as unknown as Request;

    const middleware = validate(schema);
    expect(() => middleware(mockReq, mockRes as Response, mockNext)).toThrow(ZodError);
  });

  it('throws ZodError when required field is missing', () => {
    const mockReq = {
      body: { email: 'test@example.com' },
      query: {},
      params: {},
    } as unknown as Request;

    const middleware = validate(schema);
    expect(() => middleware(mockReq, mockRes as Response, mockNext)).toThrow(ZodError);
  });
});

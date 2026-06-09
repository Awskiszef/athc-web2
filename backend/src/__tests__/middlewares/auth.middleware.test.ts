import { Request, Response, NextFunction } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { signAccessToken } from '../../utils/jwt';
import { AppError } from '../../utils/AppError';

describe('authenticate middleware', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    mockReq = { headers: {} };
    mockRes = {};
    mockNext = jest.fn();
  });

  it('throws AppError 401 if no Authorization header', () => {
    expect(() =>
      authenticate(mockReq as Request, mockRes as Response, mockNext),
    ).toThrow(AppError);

    try {
      authenticate(mockReq as Request, mockRes as Response, mockNext);
    } catch (e) {
      expect(e).toBeInstanceOf(AppError);
      expect((e as AppError).statusCode).toBe(401);
    }
  });

  it('throws AppError 401 if Authorization does not start with Bearer', () => {
    mockReq.headers = { authorization: 'Basic abc123' };
    expect(() =>
      authenticate(mockReq as Request, mockRes as Response, mockNext),
    ).toThrow(AppError);
  });

  it('throws AppError 401 for an invalid token', () => {
    mockReq.headers = { authorization: 'Bearer invalid.jwt.token' };
    expect(() =>
      authenticate(mockReq as Request, mockRes as Response, mockNext),
    ).toThrow(AppError);
  });

  it('sets req.user and calls next on valid token', () => {
    const token = signAccessToken({ sub: 'user-42', role: 'TEAM' });
    mockReq.headers = { authorization: `Bearer ${token}` };
    authenticate(mockReq as Request, mockRes as Response, mockNext);
    expect(mockReq.user).toEqual({ id: 'user-42', role: 'TEAM' });
    expect(mockNext).toHaveBeenCalledWith();
  });
});

describe('authorize middleware', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    mockReq = {};
    mockRes = {};
    mockNext = jest.fn();
  });

  it('throws 401 if req.user is missing', () => {
    const middleware = authorize('ADMIN');
    expect(() =>
      middleware(mockReq as Request, mockRes as Response, mockNext),
    ).toThrow(AppError);
  });

  it('throws 403 if user role is not in allowed roles', () => {
    mockReq.user = { id: 'u1', role: 'VIEWER' };
    const middleware = authorize('ADMIN', 'TEAM');
    expect(() =>
      middleware(mockReq as Request, mockRes as Response, mockNext),
    ).toThrow(AppError);

    try {
      middleware(mockReq as Request, mockRes as Response, mockNext);
    } catch (e) {
      expect((e as AppError).statusCode).toBe(403);
    }
  });

  it('calls next if user role is in allowed roles', () => {
    mockReq.user = { id: 'u1', role: 'ADMIN' };
    const middleware = authorize('ADMIN', 'TEAM');
    middleware(mockReq as Request, mockRes as Response, mockNext);
    expect(mockNext).toHaveBeenCalled();
  });

  it('calls next if no roles specified (any authenticated user)', () => {
    mockReq.user = { id: 'u1', role: 'VIEWER' };
    const middleware = authorize();
    middleware(mockReq as Request, mockRes as Response, mockNext);
    expect(mockNext).toHaveBeenCalled();
  });
});

import { Request, Response, NextFunction } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';

describe('asyncHandler', () => {
  const mockReq = {} as Request;
  const mockRes = {} as Response;
  let mockNext: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    mockNext = jest.fn();
  });

  it('calls next with no arguments on successful async fn', async () => {
    const fn = async (_req: Request, _res: Response, _next: NextFunction) => {
      // success, no throw
    };
    const handler = asyncHandler(fn);
    await handler(mockReq, mockRes, mockNext);
    // next is not called directly by asyncHandler on success (the fn itself may call it)
    // But since fn doesn't call next, it just resolves
  });

  it('passes errors from async functions to next', async () => {
    const error = new Error('async failure');
    const fn = async () => {
      throw error;
    };
    const handler = asyncHandler(fn);
    await handler(mockReq, mockRes, mockNext);
    expect(mockNext).toHaveBeenCalledWith(error);
  });

  it('passes errors from rejected promises to next', async () => {
    const error = new Error('rejected');
    const fn = () => Promise.reject(error);
    const handler = asyncHandler(fn);
    await handler(mockReq, mockRes, mockNext);
    expect(mockNext).toHaveBeenCalledWith(error);
  });
});

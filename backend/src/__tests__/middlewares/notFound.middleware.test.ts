import { Request, Response } from 'express';
import { notFoundHandler } from '../../middlewares/notFound.middleware';

describe('notFoundHandler middleware', () => {
  it('responds with 404 and the request path', () => {
    const mockReq = { originalUrl: '/api/nonexistent' } as Request;
    const mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    notFoundHandler(mockReq, mockRes as unknown as Response);

    expect(mockRes.status).toHaveBeenCalledWith(404);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: 'NotFound',
      path: '/api/nonexistent',
    });
  });
});

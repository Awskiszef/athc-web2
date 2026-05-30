import { Router } from 'express';

import { userController } from './user.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';

export const userRouter = Router();

userRouter.use(authenticate);

userRouter.get('/', authorize('ADMIN', 'TEAM'), asyncHandler(userController.list));
userRouter.get('/:id', authorize('ADMIN', 'TEAM'), asyncHandler(userController.get));
userRouter.patch('/:id', authorize('ADMIN'), asyncHandler(userController.update));
userRouter.delete('/:id', authorize('ADMIN'), asyncHandler(userController.remove));

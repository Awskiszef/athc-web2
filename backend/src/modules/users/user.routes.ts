import { Router } from 'express';

import { userController } from './user.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middlewares/validate.middleware';
import { updateUserSchema } from './user.validation';

export const userRouter = Router();

userRouter.use(authenticate);

userRouter.get('/', authorize('ADMIN', 'TEAM'), asyncHandler(userController.list));
userRouter.get('/:id', authorize('ADMIN', 'TEAM'), asyncHandler(userController.get));
userRouter.patch('/:id', authorize('ADMIN'), validate(updateUserSchema), asyncHandler(userController.update));
userRouter.delete('/:id', authorize('ADMIN'), asyncHandler(userController.remove));

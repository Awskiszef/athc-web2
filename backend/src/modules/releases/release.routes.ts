import { Router } from 'express';

import { releaseController } from './release.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';

export const releaseRouter = Router();

releaseRouter.get('/', asyncHandler(releaseController.list));
releaseRouter.get('/:id', asyncHandler(releaseController.get));

releaseRouter.post('/', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(releaseController.create));
releaseRouter.patch('/:id', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(releaseController.update));
releaseRouter.delete('/:id', authenticate, authorize('ADMIN'), asyncHandler(releaseController.remove));

import { Router } from 'express';

import { releaseController } from './release.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middlewares/validate.middleware';
import { createReleaseSchema, updateReleaseSchema } from './release.validation';

export const releaseRouter = Router();

releaseRouter.get('/', asyncHandler(releaseController.list));
releaseRouter.get('/:id', asyncHandler(releaseController.get));

releaseRouter.post('/', authenticate, authorize('ADMIN', 'TEAM'), validate(createReleaseSchema), asyncHandler(releaseController.create));
releaseRouter.patch('/:id', authenticate, authorize('ADMIN', 'TEAM'), validate(updateReleaseSchema), asyncHandler(releaseController.update));
releaseRouter.delete('/:id', authenticate, authorize('ADMIN'), asyncHandler(releaseController.remove));

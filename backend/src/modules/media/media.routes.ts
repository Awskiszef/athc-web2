import { Router } from 'express';

import { mediaController } from './media.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';

export const mediaRouter = Router();

mediaRouter.get('/', asyncHandler(mediaController.list));
mediaRouter.get('/:id', asyncHandler(mediaController.get));

mediaRouter.post('/', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(mediaController.create));
mediaRouter.patch('/:id', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(mediaController.update));
mediaRouter.delete('/:id', authenticate, authorize('ADMIN'), asyncHandler(mediaController.remove));

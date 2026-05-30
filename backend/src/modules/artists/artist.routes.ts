import { Router } from 'express';

import { artistController } from './artist.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';

export const artistRouter = Router();

artistRouter.get('/', asyncHandler(artistController.list));
artistRouter.get('/:id', asyncHandler(artistController.get));

artistRouter.post('/', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(artistController.create));
artistRouter.patch('/:id', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(artistController.update));
artistRouter.delete('/:id', authenticate, authorize('ADMIN'), asyncHandler(artistController.remove));

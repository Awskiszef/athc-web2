import { Router } from 'express';

import { artistController } from './artist.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middlewares/validate.middleware';
import { createArtistSchema, updateArtistSchema } from './artist.validation';

export const artistRouter = Router();

artistRouter.get('/', asyncHandler(artistController.list));
artistRouter.get('/:id', asyncHandler(artistController.get));

artistRouter.post('/', authenticate, authorize('ADMIN', 'TEAM'), validate(createArtistSchema), asyncHandler(artistController.create));
artistRouter.patch('/:id', authenticate, authorize('ADMIN', 'TEAM'), validate(updateArtistSchema), asyncHandler(artistController.update));
artistRouter.delete('/:id', authenticate, authorize('ADMIN'), asyncHandler(artistController.remove));

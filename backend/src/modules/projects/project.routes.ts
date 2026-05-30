import { Router } from 'express';

import { projectController } from './project.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';

export const projectRouter = Router();

projectRouter.get('/', asyncHandler(projectController.list));
projectRouter.get('/:id', asyncHandler(projectController.get));

projectRouter.post('/', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(projectController.create));
projectRouter.patch('/:id', authenticate, authorize('ADMIN', 'TEAM'), asyncHandler(projectController.update));
projectRouter.delete('/:id', authenticate, authorize('ADMIN'), asyncHandler(projectController.remove));

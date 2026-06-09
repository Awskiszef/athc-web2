import { Router } from 'express';

import { projectController } from './project.controller';
import { authenticate, authorize } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middlewares/validate.middleware';
import { createProjectSchema, updateProjectSchema } from './project.validation';

export const projectRouter = Router();

projectRouter.get('/', asyncHandler(projectController.list));
projectRouter.get('/:id', asyncHandler(projectController.get));

projectRouter.post('/', authenticate, authorize('ADMIN', 'TEAM'), validate(createProjectSchema), asyncHandler(projectController.create));
projectRouter.patch('/:id', authenticate, authorize('ADMIN', 'TEAM'), validate(updateProjectSchema), asyncHandler(projectController.update));
projectRouter.delete('/:id', authenticate, authorize('ADMIN'), asyncHandler(projectController.remove));

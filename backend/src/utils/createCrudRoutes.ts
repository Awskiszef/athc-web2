import { Router } from 'express';

import { authenticate, authorize } from '../middlewares/auth.middleware';
import { asyncHandler } from './asyncHandler';
import { CrudController } from './createCrudController';

interface CrudRouteOptions {
  writeRoles?: string[];
  deleteRoles?: string[];
}

export function createCrudRoutes(
  controller: CrudController,
  options: CrudRouteOptions = {},
): Router {
  const { writeRoles = ['ADMIN', 'TEAM'], deleteRoles = ['ADMIN'] } = options;
  const router = Router();

  router.get('/', asyncHandler(controller.list));
  router.get('/:id', asyncHandler(controller.get));
  router.post('/', authenticate, authorize(...writeRoles), asyncHandler(controller.create));
  router.patch('/:id', authenticate, authorize(...writeRoles), asyncHandler(controller.update));
  router.delete('/:id', authenticate, authorize(...deleteRoles), asyncHandler(controller.remove));

  return router;
}

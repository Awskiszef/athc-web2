import { createCrudRoutes } from '../../utils/createCrudRoutes';
import { releaseController } from './release.controller';

export const releaseRouter = createCrudRoutes(releaseController);

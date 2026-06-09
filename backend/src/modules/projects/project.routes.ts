import { createCrudRoutes } from '../../utils/createCrudRoutes';
import { projectController } from './project.controller';

export const projectRouter = createCrudRoutes(projectController);

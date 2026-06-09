import { createCrudController } from '../../utils/createCrudController';
import { projectService } from './project.service';

export const projectController = createCrudController(projectService);

import { createCrudController } from '../../utils/createCrudController';
import { releaseService } from './release.service';

export const releaseController = createCrudController(releaseService);

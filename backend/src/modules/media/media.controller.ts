import { createCrudController } from '../../utils/createCrudController';
import { mediaService } from './media.service';

export const mediaController = createCrudController(mediaService);

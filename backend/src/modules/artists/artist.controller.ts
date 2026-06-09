import { createCrudController } from '../../utils/createCrudController';
import { artistService } from './artist.service';

export const artistController = createCrudController(artistService);

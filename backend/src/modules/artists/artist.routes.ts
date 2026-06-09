import { createCrudRoutes } from '../../utils/createCrudRoutes';
import { artistController } from './artist.controller';

export const artistRouter = createCrudRoutes(artistController);

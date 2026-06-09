import { createCrudRoutes } from '../../utils/createCrudRoutes';
import { mediaController } from './media.controller';

export const mediaRouter = createCrudRoutes(mediaController);

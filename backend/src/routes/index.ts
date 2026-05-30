import { Router } from 'express';

import { authRouter } from '../modules/auth/auth.routes';
import { userRouter } from '../modules/users/user.routes';
import { projectRouter } from '../modules/projects/project.routes';
import { artistRouter } from '../modules/artists/artist.routes';
import { releaseRouter } from '../modules/releases/release.routes';
import { mediaRouter } from '../modules/media/media.routes';

export const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/projects', projectRouter);
apiRouter.use('/artists', artistRouter);
apiRouter.use('/releases', releaseRouter);
apiRouter.use('/media', mediaRouter);

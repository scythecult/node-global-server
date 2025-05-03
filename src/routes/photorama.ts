import { Router } from 'express';
import { AppRoute } from '../constants/common.ts';
import { authController } from '../controllers/photorama/auth.ts';
import { publicationsController } from '../controllers/photorama/publications.ts';
import { resourcesController } from '../controllers/photorama/resources.ts';
import { userController } from '../controllers/photorama/user.ts';
import { authByCookieMiddleware } from '../middlewares/authByCookieMiddleware.ts';
import { DB } from '../mocks/photorama.ts';

const photoramaRouter = Router();

resourcesController(photoramaRouter);
authController(photoramaRouter, DB);

photoramaRouter.use(AppRoute.ROOT, authByCookieMiddleware);

userController(photoramaRouter, DB);
publicationsController(photoramaRouter, DB);

export { photoramaRouter };

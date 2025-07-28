import { Router } from 'express';
import { AppRoute, PHOTORAMA_FILE_SYSTEM_BASE_DATA_PATH } from '../constants/photorama/common.ts';
import { authController } from '../controllers/photorama/auth.ts';
import { imagesController } from '../controllers/photorama/images.ts';
import { publicationsController } from '../controllers/photorama/publications.ts';
import { resourcesController } from '../controllers/photorama/resources.ts';
import { userController } from '../controllers/photorama/user.ts';
import { protectMiddleware } from '../middleware/protectMiddleware.ts';
import { DB } from '../mocks/photorama.ts';
import { ImageUploadResource } from '../resources/ImageUploadResource.ts';
import { Auth } from '../services/photorama/auth.ts';
import { Publications } from '../services/photorama/publications.ts';
import { User } from '../services/photorama/user.ts';

const photoramaRouter = Router();
const imageResource = new ImageUploadResource(PHOTORAMA_FILE_SYSTEM_BASE_DATA_PATH);

resourcesController(photoramaRouter);
authController(photoramaRouter, new Auth(DB), imageResource);
imagesController(photoramaRouter, imageResource);

photoramaRouter.use(AppRoute.ROOT, protectMiddleware);

userController(photoramaRouter, new User(DB));
publicationsController(photoramaRouter, new Publications(DB));

export { photoramaRouter };

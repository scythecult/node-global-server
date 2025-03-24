import { Router } from 'express';
import { publicationsController } from '../controllers/kekstagram/publications.ts';
import { resourcesController } from '../controllers/kekstagram/resources.ts';
import { userController } from '../controllers/kekstagram/user.ts';
import { DB } from '../mocks/kekstagram.ts';

const kekstagramRouter = Router();

resourcesController(kekstagramRouter);
publicationsController(kekstagramRouter, DB);
userController(kekstagramRouter, DB);

export { kekstagramRouter };

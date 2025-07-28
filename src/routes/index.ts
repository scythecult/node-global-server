import { Router } from 'express';
import { AppRoute } from '../constants/photorama/common';
import { indexHandler } from '../controllers';

const apiRouter = Router();

apiRouter.use(AppRoute.ROOT, indexHandler);

export { apiRouter };

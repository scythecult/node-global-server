import { Router } from 'express';
import { indexHandler } from '../controllers';
import { AppRoute } from '../constants/common';

const apiRouter = Router();

apiRouter.use(AppRoute.ROOT, indexHandler);

export { apiRouter };

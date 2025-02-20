import { Router } from 'express';
import { AppRoute } from '../constants/common';
import { indexHandler } from '../controllers';

const apiRouter = Router();

apiRouter.use(AppRoute.ROOT, indexHandler);

export { apiRouter };

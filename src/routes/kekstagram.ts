import { Router } from 'express';
import { AppRoute } from '../constants/common';
import { getRootHandler } from '../controllers/kekstagram';

const kekstagramRouter = Router();

kekstagramRouter.get(AppRoute.ROOT, getRootHandler);

export { kekstagramRouter };

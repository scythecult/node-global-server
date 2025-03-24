import express, { type Router } from 'express';
import { AppDataRoute, AppRoute, KekstagramFilePath } from '../../constants/common';
import { getRootToSrcPath } from '../../utils/path';

export const resourcesController = (appRouter: Router) => {
  appRouter.use(AppDataRoute.PICTURES, express.static(getRootToSrcPath(KekstagramFilePath.PICTURES)));
  appRouter.use(AppRoute.ROOT, express.static(getRootToSrcPath(KekstagramFilePath.STATIC)));
};

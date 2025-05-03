import express, { type Router } from 'express';
import { AppDataRoute, AppRoute, PhotoramaFilePath } from '../../constants/common';
import { getRootToSrcPath } from '../../utils/path';

export const resourcesController = (appRouter: Router) => {
  appRouter.use(AppDataRoute.USERS, express.static(getRootToSrcPath(PhotoramaFilePath.USERS)));
  appRouter.use(AppRoute.ROOT, express.static(getRootToSrcPath(PhotoramaFilePath.STATIC)));
};

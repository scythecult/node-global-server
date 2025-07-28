import express, { type Router } from 'express';
import { AppDataRoute, AppRoute, PhotoramaFilePath } from '../../constants/photorama/common';
import { getRootToSrcPath } from '../../utils/common';

export const resourcesController = (appRouter: Router) => {
  appRouter.use(AppDataRoute.USERS, express.static(getRootToSrcPath(PhotoramaFilePath.USERS)));
  appRouter.use(AppDataRoute.TEMP, express.static(getRootToSrcPath(PhotoramaFilePath.TEMP_AVATARS)));
  appRouter.use(AppRoute.ROOT, express.static(getRootToSrcPath(PhotoramaFilePath.STATIC)));
};

import express, { type Router } from 'express';
import { AppDataRoute, AppRoute, PhotoramaFilePath } from '../../constants/common';
import { getRootToSrcPath } from '../../utils/path';

export const resourcesController = (appRouter: Router) => {
  console.log('path:', getRootToSrcPath(PhotoramaFilePath.PICTURES));

  appRouter.use(AppDataRoute.PICTURES, express.static(getRootToSrcPath(PhotoramaFilePath.PICTURES)));
  appRouter.use(AppRoute.ROOT, express.static(getRootToSrcPath(PhotoramaFilePath.STATIC)));
};

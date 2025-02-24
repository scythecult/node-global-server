import express, { Router } from 'express';
import { AppDataRoute, AppRoute, KekstagramFilePath } from '../constants/common.ts';
import { getRootHandler } from '../controllers/kekstagram.ts';
import { getRootToSrcPath } from '../utils/path.ts';

const kekstagramRouter = Router();

// api/v1/kekstagram/pictures
kekstagramRouter.use(AppDataRoute.PICTURES, express.static(getRootToSrcPath(KekstagramFilePath.PICTURES)));
// api/v1/kekstagram/
kekstagramRouter.use(AppRoute.ROOT, express.static(getRootToSrcPath(KekstagramFilePath.STATIC)));
kekstagramRouter.get(AppRoute.ROOT, getRootHandler);
// TODO Добавить роут для interactions страницы
// Должен отдавать n-последних публикаций (действий) пользователей

export { kekstagramRouter };

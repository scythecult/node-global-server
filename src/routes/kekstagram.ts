import express, { Router } from 'express';
import { AppRoute, KekstagramFilePath } from '../constants/common';
import { getRootHandler } from '../controllers/kekstagram';
import { getRootToSrcPath } from '../utils/path';

const kekstagramRouter = Router();

kekstagramRouter.use(AppRoute.PICTURES, express.static(getRootToSrcPath(KekstagramFilePath.PICTURES)));
kekstagramRouter.use(AppRoute.ROOT, express.static(getRootToSrcPath(KekstagramFilePath.STATIC)));
kekstagramRouter.get(AppRoute.ROOT, getRootHandler);
// TODO Добавить роут для interactions страницы
// Должен отдавать n-последних публикаций (действий) пользователей

export { kekstagramRouter };

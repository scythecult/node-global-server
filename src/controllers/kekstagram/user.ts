import { type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute } from '../../constants/common';
import type { DataBase } from '../../mocks/kekstagram';

export const userController = (appRouter: Router, service: DataBase) => {
  const route = Router();

  appRouter.use(AppRoute.USER, route);

  route.get(AppRoute.ROOT, async (request: Request, response: Response) => {
    const users = service.getUsers();
    const userInfo = users[0];

    response.status(StatusCodes.OK).json(userInfo);
  });
};

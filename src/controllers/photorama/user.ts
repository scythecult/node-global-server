import { type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute, CookieName } from '../../constants/common';
import { validationMiddlewareBuilder } from '../../middlewares/validationMiddlewareBuilder';
import type { DataBase } from '../../mocks/photorama';
import { type UserNotePayload, userNoteSchema } from '../../schemas/photorama/user';
import type { TypedRequest } from '../../types/utils';

export const userController = (appRouter: Router, service: DataBase) => {
  const route = Router();

  appRouter.use(AppRoute.USER, route);

  route.get(AppRoute.ROOT, async (request: Request, response: Response) => {
    const sessionId = request.cookies[CookieName.USER_SESSION_ID];

    if (!sessionId) {
      response.status(StatusCodes.UNAUTHORIZED).json({ message: 'Unauthorized' });

      return;
    }

    // Вместе с инфой о пользователе подгружать список его публикаций
    // Обновить струкутуру данных пользователя
    // - добавить поле 'publications'

    const users = service.getUsers();
    const userInfo = users[1];

    // response.cookie('cookie_check', 'true');
    response.status(StatusCodes.OK).json({ message: 'Request reached', data: { userInfo } });
  });

  route.post(
    AppRoute.NOTE,
    validationMiddlewareBuilder({ bodySchema: userNoteSchema }),
    async (request: TypedRequest<UserNotePayload>, response: Response) => {
      const { userId, noteMessage } = request.body;
      const targetUser = service.findUserById(userId);

      if (targetUser) {
        const updatedUser = {
          ...targetUser,
          noteMessage,
        };

        service.updateUser(updatedUser);
      }

      response.status(StatusCodes.OK).json({ message: 'Request reached!' });
    },
  );
};

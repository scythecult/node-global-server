import { type NextFunction, type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute, CookieName } from '../../constants/photorama/common';
import { validationMiddlewareBuilder } from '../../middleware/validationMiddlewareBuilder';
import { type UserNotePayload, userNoteSchema } from '../../schemas/photorama/user';
import type { User } from '../../services/photorama/user';
import type { TypedRequest } from '../../types/utils';

export const userController = (appRouter: Router, service: User) => {
  const route = Router();

  appRouter.use(AppRoute.USER, route);

  route.get(AppRoute.ROOT, async (request: Request, response: Response, next: NextFunction) => {
    try {
      const { cookies } = request;
      const userToken = cookies[CookieName.USER_TOKEN];
      const user = await service.getUser(userToken);

      response.status(StatusCodes.OK).json({ data: { user } });
    } catch (error) {
      next(error);
    }
  });

  route.post(
    AppRoute.NOTE,
    validationMiddlewareBuilder({ body: userNoteSchema }),
    async (request: TypedRequest<UserNotePayload>, response: Response, next: NextFunction) => {
      try {
        const { userId, noteMessage, auditory } = request.body;
        const { note } = await service.updateNoteMessage(userId, noteMessage, auditory);

        response.status(StatusCodes.OK).json({ data: { note } });
      } catch (error) {
        next(error);
      }
    },
  );
};

import { type NextFunction, type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppPath, AppRoute, CookieName } from '../../constants/photorama/common';
import { checkCookiesSignupSessionIdMiddleware } from '../../middleware/checkCookiesSessionIdMiddleware';
import { validationMiddlewareBuilder } from '../../middleware/validationMiddlewareBuilder';
import { type ImageUploadResource } from '../../resources/ImageUploadResource';
import {
  type AuthConfirmPayload,
  authConfirmSchema,
  type AuthEmailPayload,
  authEmailSchema,
  type AuthSuggestedUsernamePayload,
  authSuggestedUsernameSchema,
} from '../../schemas/photorama/auth';
import type { Auth } from '../../services/photorama/auth';
import type { TypedQueryRequest, TypedRequest } from '../../types/utils';

export const authController = (appRouter: Router, service: Auth, imageResource: ImageUploadResource) => {
  const route = Router();

  appRouter.use(AppRoute.ACCOUNTS, route);

  route.get(
    `${AppRoute.SIGNUP}${AppPath.SUGGESTED}`,
    validationMiddlewareBuilder({ query: authSuggestedUsernameSchema }),
    async (request: TypedQueryRequest<AuthSuggestedUsernamePayload>, response: Response, next: NextFunction) => {
      try {
        const { username } = request.query;
        const payload = service.checkSuggestedUsername(username);

        response.status(StatusCodes.OK).json({
          data: {
            ...payload,
          },
        });
      } catch (error) {
        next(error);
      }
    },
  );

  route.post(
    `${AppRoute.SIGNUP}${AppPath.EMAIL}`,
    validationMiddlewareBuilder({ body: authEmailSchema }),
    async (request: TypedRequest<AuthEmailPayload>, response: Response, next: NextFunction) => {
      try {
        const { email } = request.body;
        const payload = service.checkEmail(email);

        response.status(StatusCodes.OK).json({
          data: {
            ...payload,
          },
        });
      } catch (error) {
        next(error);
      }
    },
  );

  route.post(
    `${AppRoute.SIGNUP}${AppPath.CONFIRM}`,
    validationMiddlewareBuilder({ body: authConfirmSchema }),
    checkCookiesSignupSessionIdMiddleware,
    async (request: TypedRequest<AuthConfirmPayload>, response: Response, next: NextFunction) => {
      try {
        const { cookies, body } = request;
        const { email, username } = body.user;
        const signupSessionId = cookies[CookieName.SIGNUP_SESSION_ID];

        const avatarUrl = await imageResource.replaceImageLocation(signupSessionId, { username });
        const { sessionId, token } = await service.createUser({ ...body.user, avatarUrl });

        response.cookie(CookieName.USER_SESSION_ID, sessionId, { path: '/' });
        response.status(StatusCodes.CREATED).json({ data: { token, user: { email, username } } });
      } catch (error) {
        next(error);
      }
    },
  );

  // TODO Mb create separate controller for login
  route.post(AppRoute.LOGIN, async (request: Request, response: Response) => {
    // TODO Check user
    // TODO Lowercase user nickname
    // response.setHeader('Authorization', 'Bearer token');
    response.status(StatusCodes.OK).json({ message: 'Successfully logged in!' });
  });
};

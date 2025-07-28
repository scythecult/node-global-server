import { type NextFunction, type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute, CookieName } from '../../constants/photorama/common';
import { checkCookiesSignupSessionIdMiddleware } from '../../middleware/checkCookiesSessionIdMiddleware';
import { validationMiddlewareBuilder } from '../../middleware/validationMiddlewareBuilder';
import type { ImageUploadResource } from '../../resources/ImageUploadResource';
import type { ImagesPayload } from '../../schemas/photorama/images';
import { imagesSchema } from '../../schemas/photorama/images';
import type { TypedRequest } from '../../types/utils';

export const imagesController = (appRouter: Router, imageResource: ImageUploadResource) => {
  const route = Router();

  appRouter.use(AppRoute.IMAGES, route);

  route.get(
    AppRoute.SIGNUP,
    checkCookiesSignupSessionIdMiddleware,
    async (request: Request, response: Response, next: NextFunction) => {
      try {
        const { cookies } = request;
        const signupSessionId = cookies[CookieName.SIGNUP_SESSION_ID];
        const avatarUrl = await imageResource.getTempAvatarUrl(signupSessionId);

        response.status(StatusCodes.OK).json({
          data: {
            avatarUrl,
          },
        });
      } catch (error) {
        next(error);
      }
    },
  );

  route.post(
    AppRoute.SIGNUP,
    validationMiddlewareBuilder({ body: imagesSchema }),
    checkCookiesSignupSessionIdMiddleware,
    async (request: TypedRequest<ImagesPayload>, response: Response, next: NextFunction) => {
      try {
        const { body, cookies } = request;
        const { image } = body;
        const signupSessionId = cookies[CookieName.SIGNUP_SESSION_ID];
        const avatarUrl = await imageResource.saveTempAvatar(image.data, signupSessionId);

        response.status(StatusCodes.OK).json({
          data: {
            avatarUrl,
          },
        });
      } catch (error) {
        next(error);
      }
    },
  );
};

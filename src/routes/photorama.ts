import { type NextFunction, type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute, CookieName } from '../constants/common.ts';
import { publicationsController } from '../controllers/photorama/publications.ts';
import { resourcesController } from '../controllers/photorama/resources.ts';
import { userController } from '../controllers/photorama/user.ts';
import { DB } from '../mocks/photorama.ts';

const photoramaRouter = Router();

resourcesController(photoramaRouter);
userController(photoramaRouter, DB);

photoramaRouter.use(AppRoute.ROOT, (request: Request, response: Response, next: NextFunction) => {
  const sessionId = request.cookies[CookieName.USER_SESSION_ID];

  // console.log('login try set-cookie', sessionId);
  // console.log('login try cookies', request.cookies);
  console.log({ sessionId, cookies: request.cookies });

  if (!sessionId) {
    response.status(StatusCodes.UNAUTHORIZED).json({ message: 'Unauthorized' });

    return;
  }

  next();
});

publicationsController(photoramaRouter, DB);

export { photoramaRouter };

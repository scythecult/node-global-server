import { type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute, CookieName } from '../../constants/common';
import { validationMiddlewareBuilder } from '../../middlewares/validationMiddlewareBuilder';
import type { DataBase } from '../../mocks/photorama';
import { type UserSignupPayload, userSignupSchema } from '../../schemas/photorama/schemas';
import { hashPassword } from '../../utils/auth';

export const userController = (appRouter: Router, service: DataBase) => {
  const route = Router();

  appRouter.use(AppRoute.ACCOUNTS, route);

  route.get(AppRoute.ROOT, async (request: Request, response: Response) => {
    const users = service.getUsers();
    const userInfo = users[1];

    // response.cookie('cookie_check', 'true');
    response.status(StatusCodes.OK).json(userInfo);
  });

  // Verification route
  route.post(AppRoute.LOGIN, async (request: Request, response: Response) => {
    // TODO Check user
    console.info(request.body, request.headers);
    response.setHeader('Authorization', 'Bearer token');
    response.status(StatusCodes.OK).json({ message: 'Successfully logged in!' });
  });

  // Signup route
  route.post(
    AppRoute.SIGNUP,
    validationMiddlewareBuilder({ bodySchema: userSignupSchema }),
    async (request: Request, response: Response) => {
      const { email, password }: UserSignupPayload = request.body;
      const user = service.getUserByEmail(email);
      console.info(request.body, request.headers);

      if (user) {
        response.status(StatusCodes.CONFLICT).json({ message: 'User already exists!' });

        return;
      }

      // service.createUser({ email, password: await hashPassword(password) });

      const sessionId = crypto.randomUUID();

      response.cookie(CookieName.USER_SESSION_ID, sessionId, { path: '/' });
      response.cookie('2', sessionId);
      response.cookie('3', sessionId);
      response.status(StatusCodes.OK).json({
        message: 'User was successfully created!',
        data: {
          email,
          password,
        },
      });
    },
  );
};

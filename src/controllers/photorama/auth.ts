import { type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute, CookieName } from '../../constants/common';
import { validationMiddlewareBuilder } from '../../middlewares/validationMiddlewareBuilder';
import type { DataBase } from '../../mocks/photorama';
import { type AuthSignupPayload, authSignupSchema } from '../../schemas/photorama/auth';
import type { TypedRequest } from '../../types/utils';
// import { hashPassword } from '../../utils/auth';

export const authController = (appRouter: Router, service: DataBase) => {
  const route = Router();

  appRouter.use(AppRoute.ACCOUNTS, route);

  // Verification route
  route.post(AppRoute.LOGIN, async (request: Request, response: Response) => {
    // TODO Check user
    // TODO Lowercase user nickname
    console.info(request.body, request.headers);
    response.setHeader('Authorization', 'Bearer token');
    response.status(StatusCodes.OK).json({ message: 'Successfully logged in!' });
  });

  // Signup route
  route.post(
    AppRoute.SIGNUP,
    validationMiddlewareBuilder({ bodySchema: authSignupSchema }),
    async (request: TypedRequest<AuthSignupPayload>, response: Response) => {
      const { email, password } = request.body;
      const user = service.getUserByEmail(email);
      console.info(request.body, request.headers);

      if (user) {
        response.status(StatusCodes.CONFLICT).json({ message: 'User already exists!' });

        return;
      }

      // service.createUser({ email, password: await hashPassword(password) });

      const sessionId = crypto.randomUUID();

      response.cookie(CookieName.USER_SESSION_ID, sessionId, { path: '/' });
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

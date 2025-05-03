import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { CookieName } from '../constants/common';

export const authByCookieMiddleware = (request: Request, response: Response, next: NextFunction) => {
  const sessionId = request.cookies[CookieName.USER_SESSION_ID];

  // console.log('login try set-cookie', sessionId);
  // console.log('login try cookies', request.cookies);
  // console.log({ sessionId, cookies: request.cookies });

  if (!sessionId) {
    response.status(StatusCodes.UNAUTHORIZED).json({ message: 'Unauthorized' });

    return;
  }

  next();
};

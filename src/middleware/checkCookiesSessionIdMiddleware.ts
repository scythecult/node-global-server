import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { CookieName } from '../constants/photorama/common';
import { ResponseMessage } from '../constants/photorama/messages';

export const checkCookiesSignupSessionIdMiddleware = (request: Request, response: Response, next: NextFunction) => {
  const { cookies } = request;
  const signupSessionId = cookies[CookieName.SIGNUP_SESSION_ID];

  if (!signupSessionId) {
    response.status(StatusCodes.UNAUTHORIZED).json({ message: ResponseMessage.UNAUTHORIZED });

    return;
  }

  next();
};

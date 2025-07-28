import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { CookieName } from '../constants/photorama/common';

export const protectMiddleware = async (request: Request, response: Response, next: NextFunction) => {
  const { cookies, path } = request;
  const sessionId = cookies[CookieName.USER_SESSION_ID];
  const jwtToken = cookies[CookieName.USER_TOKEN];

  if (!sessionId || !jwtToken) {
    response.status(StatusCodes.UNAUTHORIZED).json({
      message: `[Route]: ${path}, [Error]: ${StatusCodes.UNAUTHORIZED}, [Cause]: no sessionId or jwtToken provided`,
    });

    return;
  }

  next();
};

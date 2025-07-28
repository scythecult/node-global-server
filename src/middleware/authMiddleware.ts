import type { NextFunction, Request, Response } from 'express';

export const authMiddleware = (request: Request, resonse: Response, next: NextFunction) => {
  const { headers } = request;
  const { authorization } = headers;

  console.info({ authorization });

  next();
};

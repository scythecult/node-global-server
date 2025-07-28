import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { HttpError } from '../dtos/HttpError';

export const errorMiddleware = (error: Error | HttpError, request: Request, response: Response, _: NextFunction) => {
  if (error instanceof HttpError) {
    response.status(error.status).json({ message: error.message });

    return;
  }

  console.error('Global error handler:', error);
  response.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
};

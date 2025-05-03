import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ZodError } from 'zod';
import type { StrictZodObject } from '../types/photorama/zod';
import { parseWithSchema } from '../utils/zod';

type ValidationMiddlewareOptions = {
  bodySchema?: StrictZodObject;
  querySchema?: StrictZodObject;
  paramsSchema?: StrictZodObject;
  headerSchema?: StrictZodObject;
};

export const validationMiddlewareBuilder =
  (schema: ValidationMiddlewareOptions) => (request: Request, response: Response, next: NextFunction) => {
    const { bodySchema, paramsSchema, querySchema } = schema;

    try {
      parseWithSchema({
        schema: bodySchema,
        data: request.body,
        errorMessage: 'Invalid request body',
      });

      parseWithSchema({
        schema: paramsSchema,
        data: request.params,
        errorMessage: 'Params is requered',
      });

      parseWithSchema({
        schema: querySchema,
        data: request.query,
        errorMessage: 'Query is requered',
      });

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.errors.map((issue) => ({
          message: `[${issue.path.join('.')}] is ${issue.message}`,
        }));

        console.error(errorMessages);

        response.status(StatusCodes.BAD_REQUEST).json(errorMessages);
      } else {
        console.error('Unexpected error: ', error);
      }
    }
  };

import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ZodError } from 'zod';
import type { StrictZodObject } from '../types/photorama/zod';

type ParseWithSchema = {
  requestData: unknown;
  schema: StrictZodObject;
  message: string;
};

type ValidationRequestParts = 'body' | 'query' | 'params' | 'headers';

type ValidationMiddlewareOptions = Partial<Record<ValidationRequestParts, StrictZodObject>>;

export const ValidationMessage = {
  body: 'Invalid request body!',
  query: 'Params is requered!',
  params: 'Query is requered!',
  headers: 'Header is requered!',
};

export const parseWithSchema = async ({ schema, requestData, message }: ParseWithSchema) =>
  await schema.parseAsync(requestData, {
    error: (issue) => {
      if (issue.code === 'unrecognized_keys') {
        return { message };
      }

      return `${issue.expected}`;
    },
  });

export const validationMiddlewareBuilder =
  (schemaMap: ValidationMiddlewareOptions) => async (request: Request, response: Response, next: NextFunction) => {
    const { path } = request;
    const schemaKeys = Object.keys(schemaMap) as ValidationRequestParts[];

    try {
      for (const schemaKey of schemaKeys) {
        const schema = schemaMap[schemaKey];
        const requestData = request[schemaKey];
        const message = ValidationMessage[schemaKey];

        if (!schema || !requestData) {
          continue;
        }

        await parseWithSchema({
          schema,
          requestData,
          message,
        });
      }

      next();
    } catch (error) {
      let errorMessages;

      if (error instanceof ZodError) {
        errorMessages = error.issues.map(
          (issue) => `[Route]: ${path}, [Error]: ${issue.code}, [Value]: ${issue.input}, [Expected]: ${issue.message}`,
        );

        console.error(errorMessages);
      } else {
        console.error('Unexpected error: ', errorMessages);
      }

      response.status(StatusCodes.BAD_REQUEST).json(errorMessages);
    }
  };

import { ZodIssueCode } from 'zod';
import type { StrictZodObject } from '../types/kekstagram/zod';

export type ParseWithSchema = {
  data: unknown;
  schema?: StrictZodObject;
  errorMessage: string;
};

export const parseWithSchema = ({ schema, data, errorMessage }: ParseWithSchema) => {
  schema?.parse(data, {
    errorMap: (error, ctx) => {
      if (error.code === ZodIssueCode.unrecognized_keys) {
        return { message: errorMessage };
      }

      return { message: ctx.defaultError };
    },
  });
};

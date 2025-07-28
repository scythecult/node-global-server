import { z } from 'zod';
import { imageDataSchema, imageTypeSchema } from './schemaEntities';

export const imagesSchema = z.strictObject({
  image: z.object({
    type: imageTypeSchema,
    data: imageDataSchema,
  }),
});

export type ImagesPayload = z.infer<typeof imagesSchema>;

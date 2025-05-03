import { z } from 'zod';

const publicationId = z.string().min(1, { message: 'Publication ID is required' });

export const publicationsSchema = z.strictObject({
  userId: z.string(),
  pictureBlob: z.string(),
  description: z.string(),
});

export type PublicationsPayload = z.infer<typeof publicationsSchema>;

export const publicationsRootQuerySchema = z.strictObject({
  userName: z.string(),
});

export type PublicationsRootQuery = z.infer<typeof publicationsRootQuerySchema>;

export const publicationsLikeSchema = z.strictObject({
  publicationId,
  isLiked: z.boolean(),
});

export type PublicationsLikePayload = z.infer<typeof publicationsLikeSchema>;

export const publicationsCommentSchema = z.strictObject({
  publicationId,
  userId: z.string(),
  message: z.string(),
});

export type PublicationsCommentPayload = z.infer<typeof publicationsCommentSchema>;

export const publicationsLikeParamsSchema = z.strictObject({
  publicationId,
});

export type PublicationsLikeParams = z.infer<typeof publicationsLikeParamsSchema>;

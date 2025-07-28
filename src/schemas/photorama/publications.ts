import { z } from 'zod';
import {
  publicationCommentSchema,
  publicationIdSchema,
  publicationLikeSchema,
  userIdSchema,
  usernameSchema,
} from './schemaEntities';

export const publicationsSchema = z.strictObject({
  userId: userIdSchema,
  pictureBlob: z.string(),
  description: z.string(),
});

export type PublicationsPayload = z.infer<typeof publicationsSchema>;

export const publicationsQuerySchema = z.strictObject({
  username: usernameSchema,
});

export type PublicationsQuery = z.infer<typeof publicationsQuerySchema>;

export const publicationsLikeSchema = z.strictObject({
  id: publicationIdSchema,
  isLiked: publicationLikeSchema,
});

export type PublicationsLikePayload = z.infer<typeof publicationsLikeSchema>;

export const publicationsCommentSchema = z.strictObject({
  id: publicationIdSchema,
  userId: userIdSchema,
  message: publicationCommentSchema,
});

export type PublicationsCommentPayload = z.infer<typeof publicationsCommentSchema>;

export const publicationsLikeParamsSchema = z.strictObject({
  id: publicationLikeSchema,
});

export type PublicationsLikeParams = z.infer<typeof publicationsLikeParamsSchema>;

import { z } from 'zod';

const publicationId = z.string().min(1, { message: 'Publication ID is required' });

export const publicationSchema = z.strictObject({
  userId: z.string(),
  pictureBlob: z.string(),
  description: z.string(),
});

export type PublicationPayload = z.infer<typeof publicationSchema>;

export const likeSchema = z.strictObject({
  publicationId,
  isLiked: z.boolean(),
});

export type LikePayload = z.infer<typeof likeSchema>;

export const commentSchema = z.strictObject({
  publicationId,
  userId: z.string(),
  message: z.string(),
});

export type CommentPayload = z.infer<typeof commentSchema>;

export const routeParamsSchema = z.strictObject({
  publicationId,
});

export type RouteParams = z.infer<typeof routeParamsSchema>;

export const userSignupSchema = z.strictObject({
  email: z.string(),
  password: z.string(),
});

export type UserSignupPayload = z.infer<typeof userSignupSchema>;

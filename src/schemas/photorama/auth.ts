import { z } from 'zod';
import { birthdateSchema, emailSchema, fullnameSchema, passwordSchema, usernameSchema } from './schemaEntities';

export const authSignupSchema = z.strictObject({
  email: emailSchema,
  password: passwordSchema,
});

export type AuthSignupPayload = z.infer<typeof authSignupSchema>;

export const authEmailSchema = z.strictObject({
  email: emailSchema,
});

export type AuthEmailPayload = z.infer<typeof authEmailSchema>;

export const authSuggestedUsernameSchema = z.strictObject({
  username: usernameSchema,
});

export type AuthSuggestedUsernamePayload = z.infer<typeof authSuggestedUsernameSchema>;

export const authConfirmSchema = z.strictObject({
  user: z.object({
    username: usernameSchema,
    fullname: fullnameSchema,
    birthdate: birthdateSchema,
    email: emailSchema,
    password: passwordSchema,
  }),
});

export type AuthConfirmPayload = z.infer<typeof authConfirmSchema>;

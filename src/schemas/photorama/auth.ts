import { z } from 'zod';

export const authSignupSchema = z.strictObject({
  email: z.string(),
  password: z.string(),
});

export type AuthSignupPayload = z.infer<typeof authSignupSchema>;

import { z } from 'zod';

export const userNoteSchema = z.strictObject({
  userId: z.string(),
  noteMessage: z.string(),
});

export type UserNotePayload = z.infer<typeof userNoteSchema>;

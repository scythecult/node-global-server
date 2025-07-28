import { z } from 'zod';
import { auditorySchema, noteMessageSchema, userIdSchema } from './schemaEntities';

export const userNoteSchema = z.strictObject({
  userId: userIdSchema,
  noteMessage: noteMessageSchema,
  auditory: auditorySchema,
});

export type UserNotePayload = z.infer<typeof userNoteSchema>;

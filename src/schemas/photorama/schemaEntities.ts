import z from 'zod';
import { ValidationMessage } from '../../constants/photorama/messages';
import { MIN_NAME_LENGTH, MIN_PASSWORD_LENGTH, MIN_USERNAME_LENGTH } from '../../constants/photorama/validation';

// TODO Check https://github.com/htmlacademy-nodejs/1626805-typoteka-3/blob/master/src/schemas/article.js
export const userIdSchema = z.string().nonempty();

export const usernameSchema = z.string().min(MIN_USERNAME_LENGTH, { message: ValidationMessage.USERNAME_ERROR });

export const fullnameSchema = z.string().min(MIN_NAME_LENGTH, { message: ValidationMessage.FULLNAME_ERROR });

export const birthdateSchema = z.string().nonempty({ message: ValidationMessage.BIRTDATE_ERROR });

export const emailSchema = z.email({ message: ValidationMessage.EMAIL_ERROR });

export const passwordSchema = z.string().min(MIN_PASSWORD_LENGTH, { message: ValidationMessage.PASSWORD_ERROR });

export const noteMessageSchema = z.string();

export const auditorySchema = z.literal('friends').or(z.literal('subscribed'));

export const imageTypeSchema = z.string();

export const imageDataSchema = z.array(z.number());

export const publicationIdSchema = z.string().min(1, { message: 'Publication ID is required' });

export const publicationLikeSchema = z.boolean();

export const publicationCommentSchema = z.string().nonempty();

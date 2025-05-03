import { type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
// import * as jose from 'jose'
import { AppRoute } from '../../constants/common';
import { validationMiddlewareBuilder } from '../../middlewares/validationMiddlewareBuilder';
import { type DataBase } from '../../mocks/photorama';
import {
  type PublicationsCommentPayload,
  publicationsCommentSchema,
  type PublicationsLikeParams,
  publicationsLikeParamsSchema,
  type PublicationsLikePayload,
  publicationsLikeSchema,
  type PublicationsRootQuery,
  publicationsRootQuerySchema,
} from '../../schemas/photorama/publications';
import type { TypedQueryRequest, TypedRequest } from '../../types/utils';

export const publicationsController = (appRouter: Router, service: DataBase) => {
  const route = Router();

  appRouter.use(AppRoute.PUBLICATIONS, route);

  route.get(
    AppRoute.ROOT,
    validationMiddlewareBuilder({ querySchema: publicationsRootQuerySchema }),
    async (request: TypedQueryRequest<PublicationsRootQuery>, response: Response) => {
      const { userName } = request.query;

      // eslint-disable-next-line no-console
      console.log({ userName });
      // Найти несколько (>= 5) публикаций пользователей на которых подписан текущий пользователь
      // Смешать со всеми публикациями приложения
      // - публикации подписок вначале
      // - на фронте подгружать лениво по скроллу
      const subscribedUsersPublications = service.getSubscribedUsersPublications(userName);
      // const publications = [...subscribedUsersPublications, ...(await service.getPublications())];

      response.status(StatusCodes.OK).json({ data: { publications: subscribedUsersPublications } });
    },
  );

  route.post(
    `${AppRoute.LIKES}/:publicationId`,
    validationMiddlewareBuilder({ paramsSchema: publicationsLikeParamsSchema, bodySchema: publicationsLikeSchema }),
    async (request: TypedRequest<PublicationsLikePayload, PublicationsLikeParams>, response: Response) => {
      const { publicationId } = request.params;
      const { isLiked } = request.body;

      const publications = await service.updatePublicationLikeStatus({ publicationId, isLiked });

      response.status(StatusCodes.OK).json({ message: 'Like updated!', data: { publications } });
    },
  );

  route.post(
    AppRoute.COMMENTS,
    validationMiddlewareBuilder({ bodySchema: publicationsCommentSchema }),
    async (request: TypedRequest<PublicationsCommentPayload>, response: Response) => {
      const { publicationId, userId, message = '' } = request.body;

      await service.createComment({ publicationId, userId, message });

      response.status(StatusCodes.OK).json({ message: 'Comment added!', data: { userId, message } });
    },
  );
};

// export const postPublicationsLikeHandler =

// ==Entities==:

// User
// Publication
// Comment
// Like

// User
//   id: uuid;
//   name: string;
//   avatar: string;
//   email: string;
//   password: string;
//   publications: Publication[];
//   likedPublications: Publication[];
//   subscribedUsers: User[];

// Publication
//   id: uuid;
//   pictureUrl: string;
//   description: string;
//   user: User;
//   likes: Like[];
//   comments: Comment[];

// Comment
//   id: uuid;
//   message: string;
//   createdAt: Date;
//   user: User;
//   likes: Like[];
//   isLiked: boolean;

// Like
//   id: uuid;
//   user: User;

// ==Relations==:

// one User has many Publication[]
// many Publication[] belongs to User

// one Publication has many Comment[]
// Comment[] belongs to Publication

// one Publication has many Like[]
// Like[] belongs to Publication

// one Comment has many Like[]
// Like[] belongs to Comment

import { type Request, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
// import * as jose from 'jose'
import { AppRoute } from '../../constants/common';
import { validationMiddlewareBuilder } from '../../middlewares/validationMiddlewareBuilder';
import { type DataBase } from '../../mocks/photorama';
import {
  type CommentPayload,
  commentSchema,
  type LikePayload,
  likeSchema,
  routeParamsSchema,
} from '../../schemas/photorama/schemas';

export const publicationsController = (appRouter: Router, service: DataBase) => {
  const route = Router();

  appRouter.use(AppRoute.PUBLICATIONS, route);

  route.get(AppRoute.ROOT, async (request: Request, response: Response) => {
    const publications = await service.getPublications();

    // TODO Add 'data' field
    response.status(StatusCodes.OK).json(publications);
  });

  route.post(
    `${AppRoute.LIKES}/:publicationId`,
    validationMiddlewareBuilder({ paramsSchema: routeParamsSchema, bodySchema: likeSchema }),
    async (request: Request, response: Response) => {
      const { publicationId } = request.params;
      const { isLiked }: LikePayload = request.body;
      const publications = await service.updatePublicationLikeStatus({ publicationId, isLiked });

      response.status(StatusCodes.OK).json({ message: 'Request reached!', publications });
    },
  );

  route.post(
    AppRoute.COMMENTS,
    validationMiddlewareBuilder({ bodySchema: commentSchema }),
    async (request: Request, response: Response) => {
      const { publicationId, userId, message = '' }: CommentPayload = request.body;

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

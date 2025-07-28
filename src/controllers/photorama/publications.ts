import { type NextFunction, type Response, Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppRoute } from '../../constants/photorama/common';
import { validationMiddlewareBuilder } from '../../middleware/validationMiddlewareBuilder';
import {
  type PublicationsCommentPayload,
  publicationsCommentSchema,
  type PublicationsLikePayload,
  publicationsLikeSchema,
  type PublicationsQuery,
  publicationsQuerySchema,
} from '../../schemas/photorama/publications';
import type { Publications } from '../../services/photorama/publications';
import type { TypedQueryRequest, TypedRequest } from '../../types/utils';

export const publicationsController = (appRouter: Router, service: Publications) => {
  const route = Router();

  appRouter.use(AppRoute.PUBLICATIONS, route);

  route.get(
    AppRoute.ROOT,
    validationMiddlewareBuilder({ query: publicationsQuerySchema }),
    async (request: TypedQueryRequest<PublicationsQuery>, response: Response, next: NextFunction) => {
      try {
        const { username } = request.query;
        const publications = service.getPublications(username);

        response.status(StatusCodes.OK).json({ data: { publications } });
      } catch (error) {
        next(error);
      }
    },
  );

  route.post(
    `${AppRoute.LIKES}`,
    validationMiddlewareBuilder({ body: publicationsLikeSchema }),
    async (request: TypedRequest<PublicationsLikePayload>, response: Response, next: NextFunction) => {
      try {
        const { id, isLiked } = request.body;
        const publications = await service.updateLikeStatus(id, isLiked);

        response.status(StatusCodes.OK).json({ message: 'Like updated!', data: { publications } });
      } catch (error) {
        next(error);
      }
    },
  );

  route.post(
    AppRoute.COMMENTS,
    validationMiddlewareBuilder({ body: publicationsCommentSchema }),
    async (request: TypedRequest<PublicationsCommentPayload>, response: Response, next: NextFunction) => {
      try {
        const { id, userId, message = '' } = request.body;
        await service.createComment(id, userId, message);

        response.status(StatusCodes.OK).json({ message: 'Comment added!', data: { userId, message } });
      } catch (error) {
        next(error);
      }
    },
  );
};

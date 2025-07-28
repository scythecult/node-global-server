import { StatusCodes } from 'http-status-codes';
import { ErrorMessage } from '../../constants/photorama/messages';
import { HttpError } from '../../dtos/HttpError';
import type { DataBase } from '../../mocks/photorama';

export class Publications {
  #database: DataBase;
  constructor(database: DataBase) {
    this.#database = database;
  }

  getPublications(username: string) {
    let publications = this.#database.getPublications();

    // TODO Think?
    if (publications.length) {
      return publications;
    }

    const user = this.#database.getUserByName(username);

    if (!user) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, ErrorMessage.USER_ERROR);
    }

    const { subscribedUsers } = user;

    if (subscribedUsers) {
      publications = subscribedUsers
        .map((subscribedUser) => {
          const user = this.#database.getUserByName(subscribedUser);

          if (user?.publications?.length) {
            return user.publications;
          }

          return [];
        })
        .flat();
    }
    // TODO
    // Найти несколько (>= 5) публикаций пользователей на которых подписан текущий пользователь
    // Смешать со всеми публикациями приложения
    // - публикации подписок вначале
    // - на фронте подгружать лениво по скроллу
    // - если имя пользователя не передано, показать публикации всех пользователей?
    // const subscribedUsersPublications = service.getSubscribedUsersPublications(username);
    // const publications =  [...subscribedUsersPublications, ...(await service.getPublications())];

    return publications;
  }

  async updateLikeStatus(id: string, isLiked: boolean) {
    return await this.#database.updatePublications({ id, isLiked });
  }

  async createComment(id: string, userId: string, message: string) {
    return await this.#database.createComment({ id, userId, message });
  }
}

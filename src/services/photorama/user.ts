import { StatusCodes } from 'http-status-codes';
import { ErrorMessage } from '../../constants/photorama/messages';
import { HttpError } from '../../dtos/HttpError';
import type { DataBase } from '../../mocks/photorama';
import type { Auditory, JwtUserPlayload } from '../../types/photorama/common';
import { verifyJWT } from '../../utils/auth';

export class User {
  #database: DataBase;
  constructor(database: DataBase) {
    this.#database = database;
  }

  async getUser(jwtToken: string) {
    const { payload } = await verifyJWT<JwtUserPlayload>(jwtToken);
    const user = this.#database.findUserById(payload.id);

    if (!user) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, ErrorMessage.USER_ERROR);
    }

    return user;
  }

  async updateNoteMessage(userId: string, noteMessage: string, auditory: Auditory) {
    const user = this.#database.findUserById(userId);

    if (!user) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, ErrorMessage.USER_ERROR);
    }

    const updatedUser = {
      ...user,
      note: {
        message: noteMessage,
        auditory,
      },
    };

    return this.#database.updateUser(updatedUser);
  }
}

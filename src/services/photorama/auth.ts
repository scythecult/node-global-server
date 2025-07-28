import type { DataBase } from '../../mocks/photorama';
import type { CreateUserPayload } from '../../types/photorama/common';
import { createJWT, hashPassword } from '../../utils/auth';

export class Auth {
  #database: DataBase;

  constructor(database: DataBase) {
    this.#database = database;
  }

  checkSuggestedUsername(username: string) {
    const user = this.#database.getUserByName(username);

    return {
      isAvailable: !user,
      username,
    };
  }

  checkEmail(email: string) {
    const user = this.#database.getUserByEmail(email);

    return {
      isAvailable: !user,
      email,
    };
  }

  async createUser(user: CreateUserPayload) {
    const { password } = user;

    const newUser = {
      id: crypto.randomUUID(),
      ...user,
      // ALWAYS HASH PASSWORDS BEFORE ADD TO DB
      password: await hashPassword(password),
      noteMessage: '',
      subscribedUsers: ['test1', 'test2'],
      publications: [],
    };

    this.#database.users.push(newUser);

    // THEN RETURN PLAIN PASSWORD
    newUser.password = password;

    const sessionId = crypto.randomUUID();
    const token = await createJWT(newUser.id);

    return { user: newUser, sessionId, token };
  }
}

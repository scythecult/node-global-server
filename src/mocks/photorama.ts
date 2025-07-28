import { PHOTORAMA_URL } from '../constants/photorama/common';
import type { PublicationsCommentPayload, PublicationsLikePayload } from '../schemas/photorama/publications';
import type { CreateUserPayload, Publication, User } from '../types/photorama/common';
import { createJWT, hashPassword } from '../utils/auth';
import { USER_PIROJOK_PUBLICATIONS, USER_SANYA_PUBLICATIONS } from './user';

export type DataBase = {
  publications: Publication[];
  users: User[];
  getPublications: () => Publication[];
  getPublicationsOld?: () => Promise<Publication[]>;
  setPublications: (publications: Publication[]) => void;
  getUsers: () => User[];
  setUsers: (users: User[]) => void;
  createComment: (commentPayload: PublicationsCommentPayload) => Promise<Publication[]>;
  updatePublications: (likePayload: PublicationsLikePayload) => Promise<Publication[]>;
  getUserByEmail: (email: string) => User | undefined;
  getUserByName: (name: string) => User | undefined;
  getSubscribedUsersPublications: (name: string) => Publication[];
  // TODO Make specific types
  createUser: (payload: CreateUserPayload) => Promise<{ user: User; sessionId: string; token: string }>;
  findUserById: (id: string) => User | undefined;
  updateUser: (updatedUser: User) => User;
};

const DB: DataBase = {
  publications: [...USER_SANYA_PUBLICATIONS],
  users: [
    {
      id: crypto.randomUUID(),
      username: 'sanya',
      email: 'check@gmail.net',
      password: '1234',
      fullname: 'Sanya',
      birthdate: '2000-01-01',
      note: { message: 'bla bla', auditory: 'subscribed' },
      avatarUrl: 'http://localhost:9666/photorama/api/v1/users/sanya/feed/avatar.jpg',
      subscribedUsers: ['pirojok', 'user2'],
      publications: USER_SANYA_PUBLICATIONS,
    },
    {
      id: crypto.randomUUID(),
      username: 'pirojok',
      fullname: 'Sanya',
      birthdate: '2000-01-01',
      email: 'pampam@rutube.net',
      password: '4321',
      note: { message: 'bla blabla blabla blabla blabla bla', auditory: 'friends' },
      avatarUrl: 'http://localhost:9666/photorama/api/v1/users/pirojok/feed/avatar.jpg',
      subscribedUsers: ['sanya', 'user2', 'user1', 'user1', 'user1'],
      publications: USER_PIROJOK_PUBLICATIONS,
    },
  ],

  getUserByEmail(email: string) {
    return this.users.find((user) => user.email === email);
  },
  getUserByName(username: string) {
    return this.users.find((user) => user.username === username);
  },

  getPublications() {
    return this.publications;
  },

  /**
   * @deprecated
   */
  getSubscribedUsersPublications(name: string) {
    if (this.publications.length) {
      return this.publications;
    }

    const user = this.getUserByName(name);
    // TODO make recoursive
    if (user) {
      const { subscribedUsers } = user;

      if (subscribedUsers) {
        this.publications = subscribedUsers
          .map((subscribedUser) => {
            const user = this.getUserByName(subscribedUser);

            if (user?.publications?.length) {
              return user.publications;
            }

            return [];
          })
          .flat();
      }
    }

    return this.publications;
  },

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

    this.users.push(newUser);

    // THEN RETURN PLAIN PASSWORD
    newUser.password = password;

    const sessionId = crypto.randomUUID();
    const token = await createJWT(newUser.id);

    return { user: newUser, sessionId, token };
  },

  updateUser(updatedUser: User) {
    const userIndex = this.users.findIndex((user) => user.id === updatedUser.id);
    this.users[userIndex] = updatedUser;

    // TODO Remove password and other sensitive data
    return this.users[userIndex];
  },

  /**
   * @deprecated
   */
  async getPublicationsOld() {
    const rawResult = await fetch(PHOTORAMA_URL);
    const result: Publication[] = await rawResult.json();

    this.publications = this.publications.length
      ? this.publications
      : result.map((picture) => {
          return {
            userId: '',
            id: picture.id,
            isLiked: false,
            url: 'http://localhost:9666/photorama/api/v1/users/pirojok/feed/images/1.jpg',
            likes: picture.likes,
            comments: picture.comments.map((comment) => ({
              ...comment,
              avatar: 'http://localhost:9666/photorama/api/v1/users/pirojok/feed/images/1.jpg',
            })),
            description: picture.description,
          };
        });

    return this.publications;
  },
  setPublications(publications: Publication[]) {
    this.publications = publications;
  },
  getUsers() {
    return this.users;
  },
  setUsers(users: User[]) {
    this.users = users;
  },
  findUserById(id: string) {
    return this.users.find((user) => user.id === id);
  },

  async createComment(commentPayload: PublicationsCommentPayload) {
    const { id, userId, message } = commentPayload;
    const users = this.getUsers();
    const currentPublicationIndex = this.publications.findIndex((publication) => publication.id === id);
    const currentUser = users.find((user) => user.id === userId);

    if (currentPublicationIndex !== -1 && currentUser && currentUser.id) {
      const { avatarUrl, username } = currentUser;

      if (avatarUrl && username) {
        const newComment = {
          id: crypto.randomUUID(),
          message,
          avatarUrl,
          username,
        };
        const currentPublication = this.publications[currentPublicationIndex];
        currentPublication.comments.push(newComment);

        this.publications[currentPublicationIndex] = currentPublication;
      }
    }

    return this.publications;
  },

  async updatePublications(likePayload: PublicationsLikePayload) {
    const { id, isLiked } = likePayload;

    this.publications = this.publications.map((publication) => {
      if (publication.id === id) {
        publication = { ...publication, isLiked, likes: isLiked ? publication.likes + 1 : publication.likes - 1 };
      }

      return publication;
    });

    return this.publications;
  },
};

export { DB };

import { PHOTORAMA_URL } from '../constants/common';
import type { PublicationsCommentPayload, PublicationsLikePayload } from '../schemas/photorama/publications';
import type { Publication, User } from '../types/photorama/common';
import { USER_PIROJOK_PUBLICATIONS, USER_SANYA_PUBLICATIONS } from './user';

export type DataBase = {
  publications: Publication[];
  users: User[];
  getPublications: () => Promise<Publication[]>;
  setPublications: (publications: Publication[]) => void;
  getUsers: () => User[];
  setUsers: (users: User[]) => void;
  createComment: (commentPayload: PublicationsCommentPayload) => Promise<Publication[]>;
  updatePublicationLikeStatus: (likePayload: PublicationsLikePayload) => Promise<Publication[]>;
  getUserByEmail: (email: string) => User | undefined;
  getUserByName: (name: string) => User | undefined;
  getSubscribedUsersPublications: (name: string) => Publication[];
  createUser: ({ password, email }: { password: string; email: string }) => void;
  findUserById: (id: string) => User | undefined;
  updateUser: (updatedUser: User) => void;
};

const DB: DataBase = {
  publications: [],
  users: [
    {
      id: crypto.randomUUID(),
      name: 'sanya',
      email: 'check@gmail.net',
      password: '1234',
      noteMessage: 'bla bla',
      avatar: 'http://localhost:9666/photorama/api/v1/users/sanya/feed/avatar.jpg',
      subscribedUsers: ['pirojok', 'user2'],
      publications: USER_SANYA_PUBLICATIONS,
    },
    {
      id: crypto.randomUUID(),
      name: 'pirojok',
      email: 'pampam@rutube.net',
      password: '4321',
      noteMessage: 'bla blabla blabla blabla blabla bla',
      avatar: 'http://localhost:9666/photorama/api/v1/users/pirojok/feed/avatar.jpg',
      subscribedUsers: ['sanya', 'user2', 'user1', 'user1', 'user1'],
      publications: USER_PIROJOK_PUBLICATIONS,
    },
  ],

  getUserByEmail(email: string) {
    return this.users.find((user) => user.email === email);
  },
  getUserByName(name: string) {
    return this.users.find((user) => user.name === name);
  },

  getSubscribedUsersPublications(name: string) {
    if (this.publications.length) {
      return this.publications;
    }

    const currentUser = this.getUserByName(name);
    // TODO make recoursive
    if (currentUser) {
      const { subscribedUsers } = currentUser;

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

  createUser({ password, email }: { password: string; email: string }) {
    this.users.push({
      id: crypto.randomUUID(),
      email,
      password,
    });
  },

  updateUser(updatedUser: User) {
    const userIndex = this.users.findIndex((user) => user.id === updatedUser.id);
    this.users[userIndex] = updatedUser;

    return this.users[userIndex];
  },
  async getPublications() {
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
    const { publicationId, userId, message } = commentPayload;
    const users = this.getUsers();
    const currentPublicationIndex = this.publications.findIndex((publication) => publication.id === publicationId);
    const currentUser = users.find((user) => user.id === userId);

    if (currentPublicationIndex !== -1 && currentUser && currentUser.id) {
      const { avatar, name } = currentUser;

      if (avatar && name) {
        const newComment = {
          id: crypto.randomUUID(),
          message,
          avatar,
          name,
        };
        const currentPublication = this.publications[currentPublicationIndex];
        currentPublication.comments.push(newComment);

        this.publications[currentPublicationIndex] = currentPublication;
      }
    }

    return this.publications;
  },
  async updatePublicationLikeStatus({ publicationId, isLiked }: PublicationsLikePayload) {
    this.publications = this.publications.map((publication) => {
      if (publication.id === publicationId) {
        publication = { ...publication, isLiked, likes: isLiked ? publication.likes + 1 : publication.likes - 1 };
      }

      return publication;
    });

    return this.publications;
  },
};

export { DB };

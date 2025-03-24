import { KEKSTAGRAM_URL } from '../constants/common';
import type { CommentPayload, LikePayload } from '../schemas/kekstagram/schemas';
import type { Publication, User } from '../types/kekstagram/common';

export type DataBase = {
  publications: Publication[];
  users: User[];
  getPublications: () => Promise<Publication[]>;
  setPublications: (publications: Publication[]) => void;
  getUsers: () => User[];
  setUsers: (users: User[]) => void;
  createComment: (commentPayload: CommentPayload) => Promise<Publication[]>;
  updatePublicationLikeStatus: (likePayload: LikePayload) => Promise<Publication[]>;
};

const DB: DataBase = {
  publications: [],
  users: [
    {
      id: crypto.randomUUID(),
      name: 'UsernameUsernameUsername',
      email: 'check@gmail.net',
      password: '1234',
      avatar: '/',
      subscribedUsers: ['user1', 'user2'],
    },
    {
      id: crypto.randomUUID(),
      name: 'Pirojok',
      email: 'pampam@rutube.net',
      password: '4321',
      avatar: '/',
      subscribedUsers: ['user1', 'user2', 'user1', 'user1', 'user1'],
    },
  ],

  async getPublications() {
    const rawResult = await fetch(KEKSTAGRAM_URL);
    const result: Publication[] = await rawResult.json();

    this.publications = this.publications.length
      ? this.publications
      : result.map((picture) => {
          return {
            userId: '',
            id: picture.id,
            isLiked: false,
            url: 'http://localhost:9666/api/v1/kekstagram/pictures/1.jpg',
            likes: picture.likes,
            comments: picture.comments.map((comment) => ({
              ...comment,
              avatar: 'http://localhost:9666/api/v1/kekstagram/pictures/1.jpg',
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
  async createComment(commentPayload: CommentPayload) {
    const { publicationId, userId, message } = commentPayload;
    const users = this.getUsers();
    const currentPublicationIndex = this.publications.findIndex((publication) => +publication.id === +publicationId);
    const currentUser = users.find((user) => user.id === userId);

    if (currentPublicationIndex !== -1 && currentUser && currentUser.id) {
      const { avatar, name } = currentUser;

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

    return this.publications;
  },
  async updatePublicationLikeStatus({ publicationId, isLiked }: LikePayload) {
    this.publications = this.publications.map((picture) => {
      let newPublication = {
        userId: '',
        id: picture.id,
        url: 'http://localhost:9666/api/v1/kekstagram/pictures/1.jpg',
        isLiked: picture.isLiked,
        likes: picture.likes,
        comments: picture.comments.map((comment) => ({
          ...comment,
          avatar: 'http://localhost:9666/api/v1/kekstagram/pictures/1.jpg',
        })),
        description: picture.description,
      };

      if (+picture.id === +publicationId) {
        newPublication = { ...newPublication, isLiked, likes: isLiked ? picture.likes + 1 : picture.likes - 1 };
      }

      return newPublication;
    });

    return this.publications;
  },
};

export { DB };

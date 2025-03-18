import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
// import * as jose from 'jose'
import { KEKSTAGRAM_URL } from '../../constants/common';
import type { Publication } from '../../types/kekstagram/common';

// TODO Temporary here until Prisma init
let publications: Publication[] = [];
const users = [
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
];

const getPublicationsHandler = async (request: Request, response: Response) => {
  const rawResult = await fetch(KEKSTAGRAM_URL);
  const result: Publication[] = await rawResult.json();

  publications = publications.length
    ? publications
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

  // console.log(createJWT());

  response.status(StatusCodes.OK).json(publications);
};

const postLikeHandler = async (request: Request, response: Response) => {
  // TODO Get userId from who liked
  const { publicationLikeId, isLiked } = request.body;

  // TODO Get publication by id from DB
  publications = publications.map((picture) => {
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

    if (+picture.id === +publicationLikeId) {
      newPublication = { ...newPublication, isLiked, likes: isLiked ? picture.likes + 1 : picture.likes - 1 };
    }

    return newPublication;
  });

  response.status(StatusCodes.OK).json({ message: 'Request reached!', publications });
};

const getUserInfoHandler = async (request: Request, response: Response) => {
  // const { usetToken } = request.body;
  const userInfo = users[0];

  response.status(StatusCodes.OK).json(userInfo);
};
// TODO REFACTORING
const postCommentsHandler = async (request: Request, response: Response) => {
  const { publicationId, userId, commentMessage = '' } = request.body;

  const currentPublicationIndex = publications.findIndex((publication) => +publication.id === +publicationId);
  const currentUser = users.find((user) => user.id === userId);

  // {
  //   "id": 0,
  //   "avatar": "img/avatar-6.svg",
  //   "message": "Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце-концов это просто непрофессионально. Непонятен один момент: как так-то?!",
  //   "name": "Степан"
  // },

  if (currentPublicationIndex !== -1 && currentUser && currentUser.id) {
    const { avatar, name } = currentUser;

    const newComment = {
      id: crypto.randomUUID(),
      message: commentMessage,
      avatar,
      name,
    };
    const currentPublication = publications[currentPublicationIndex];
    currentPublication.comments.push(newComment);

    publications[currentPublicationIndex] = currentPublication;

    response.status(StatusCodes.OK).json({ message: 'Comment added!', userId, commentMessage });

    return;
  }

  response.status(StatusCodes.NOT_FOUND).json({ message: 'Need more info!' });
};

export { getPublicationsHandler, getUserInfoHandler, postLikeHandler, postCommentsHandler };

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

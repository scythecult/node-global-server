import { StatusCodes } from 'http-status-codes';
import { KEKSTAGRAM_URL } from '../constants/common';
import { Request, Response } from 'express';
import { Picture } from '../types/kekstagram/common';
// import { createJWT } from '../utils/auth';

const getRootHandler = async (request: Request, response: Response) => {
  const rawResult = await fetch(KEKSTAGRAM_URL);
  const result: Picture[] = await rawResult.json();

  const transformedResult = result.map((picture) => {
    return {
      userId: '',
      id: picture.id,
      url: 'http://localhost:9666/kekstagram/pictures/1.jpg',
      likes: picture.likes,
      comments: picture.comments,
      description: picture.description,
    };
  });

  // console.log(createJWT());

  response.status(StatusCodes.OK).json(transformedResult);
};

export { getRootHandler };

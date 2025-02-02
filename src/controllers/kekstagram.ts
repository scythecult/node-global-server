import { StatusCodes } from 'http-status-codes';
import { KEKSTAGRAM_URL } from '../constants/common';
import { Request, Response } from 'express';
import { createJWT } from '../utils/auth';

const getRootHandler = async (request: Request, response: Response) => {
  const rawResult = await fetch(KEKSTAGRAM_URL);
  const result = await rawResult.json();

  console.log(createJWT());

  response.status(StatusCodes.OK).json(result);
};

export { getRootHandler };

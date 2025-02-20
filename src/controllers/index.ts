import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

const indexHandler = async (request: Request, response: Response) => {
  const { headers } = request;

  response.status(StatusCodes.OK).json({ message: 'Request reached!', headers });
};

export { indexHandler };

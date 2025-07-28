import type { StatusCodes } from 'http-status-codes';

export class HttpError extends Error {
  status: StatusCodes;
  message: string;

  constructor(status: StatusCodes, message: string) {
    super(message);
    this.status = status;
    this.message = message;
  }
}

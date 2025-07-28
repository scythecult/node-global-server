import type { JwtPayload } from 'jsonwebtoken';

/**
 * Additional vendor fields in express.Request.
 */

declare global {
  namespace Express {
    interface Request {
      user?: string | JwtPayload;
    }
  }

  namespace NodeJS {
    interface ProcessEnv {
      JWT_SECRET: string;
      JWT_EXPIRATION_TIME: string;
      JWT_ISSUER: string;
      JWT_AUDIENCE: string;
      JWT_ALGORITHM: string;
      BCRYPT_SALT_ROUNDS: number;
    }
  }
}

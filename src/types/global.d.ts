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
    }
  }
}

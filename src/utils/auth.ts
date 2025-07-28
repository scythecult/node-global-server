import bcrypt from 'bcryptjs';
import { type JWTPayload, jwtVerify, type JWTVerifyResult, SignJWT } from 'jose';
import { createSecretKey } from 'node:crypto';
import {
  BCRYPT_SALT_ROUNDS,
  JWT_ALGORITHM,
  JWT_AUDIENCE,
  JWT_EXPIRATION_TIME,
  JWT_ISSUER,
  JWT_SECRET,
} from '../constants/auth';

const secretKey = createSecretKey(JWT_SECRET, 'utf-8');

export const createJWT = async (id: string) =>
  await new SignJWT({ id })
    .setProtectedHeader({ alg: JWT_ALGORITHM })
    .setIssuedAt()
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setExpirationTime(JWT_EXPIRATION_TIME)
    .sign(secretKey);

export const verifyJWT = async <T extends JWTPayload>(token: string): Promise<JWTVerifyResult<T>> =>
  await jwtVerify(token, secretKey, {
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
    algorithms: [JWT_ALGORITHM],
  });

export const comparePasswords = async (plainPassword: string, hashedPassword: string) =>
  await bcrypt.compare(plainPassword, hashedPassword);

export const hashPassword = async (plainPassword: string) => await bcrypt.hash(plainPassword, BCRYPT_SALT_ROUNDS);

// export const decodeJWT = <T>(token: string): T | JwtPayload => {
//   const result = jwt.decode(token);

//   return result && typeof result === 'object' ? result : {};
// };

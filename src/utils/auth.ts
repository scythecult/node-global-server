export * as jose from 'jose';
import bcrypt from 'bcryptjs';
import { BCRYPT_SALT_ROUNDS } from '../constants/auth';

// TODO Implement JWT
export const createJWT = () => '';
// jwt.sign({ name: 'Ale', age: 32, city: 'Moscow' }, process.env.JWT_SECRET, { expiresIn: '1d' });

// export const createJWT = (userInfo: UserInfo) =>
//   jwt.sign({ id: userInfo.id, name: userInfo.name }, process.env.JWT_SECRET, { expiresIn: '1h' });

export const comparePasswords = async (plainPassword: string, hashedPassword: string) =>
  await bcrypt.compare(plainPassword, hashedPassword);

export const hashPassword = async (plainPassword: string) => await bcrypt.hash(plainPassword, BCRYPT_SALT_ROUNDS);

// export const decodeJWT = <T>(token: string): T | JwtPayload => {
//   const result = jwt.decode(token);

//   return result && typeof result === 'object' ? result : {};
// };

import jwt from 'jsonwebtoken';

export const createJWT = (user?: any) =>
  jwt.sign({ name: 'Ale', age: 32, city: 'Moscow' }, process.env.JWT_SECRET, { expiresIn: '1d' });

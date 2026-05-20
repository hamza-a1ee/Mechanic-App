import { User } from '@src/generated/prisma/client';

export function sanitizeUser(user: User): Omit<User, 'password'> {
  const { password: _, ...sanitizedUser } = user;
  return sanitizedUser;
}

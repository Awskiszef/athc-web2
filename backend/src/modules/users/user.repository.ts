import { Prisma } from '@prisma/client';

import { prisma } from '../../config/prisma';

const publicSelect = {
  id: true,
  email: true,
  role: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

export class UserRepository {
  findMany() {
    return prisma.user.findMany({ select: publicSelect });
  }

  findById(id: string) {
    return prisma.user.findUnique({ where: { id }, select: publicSelect });
  }

  update(id: string, data: Prisma.UserUpdateInput) {
    return prisma.user.update({ where: { id }, data, select: publicSelect });
  }

  delete(id: string) {
    return prisma.user.delete({ where: { id }, select: publicSelect });
  }
}

export const userRepository = new UserRepository();

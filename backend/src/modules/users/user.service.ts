import { Prisma } from '@prisma/client';

import { userRepository } from './user.repository';
import { AppError } from '../../utils/AppError';

export class UserService {
  list() {
    return userRepository.findMany();
  }

  async getById(id: string) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  }

  update(id: string, data: Prisma.UserUpdateInput) {
    return userRepository.update(id, data);
  }

  remove(id: string) {
    return userRepository.delete(id);
  }
}

export const userService = new UserService();

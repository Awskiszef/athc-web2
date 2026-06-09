import { Prisma } from '@prisma/client';

import { userRepository } from './user.repository';
import { ensureFound } from '../../utils/ensureFound';

export class UserService {
  list() {
    return userRepository.findMany();
  }

  async getById(id: string) {
    const user = await userRepository.findById(id);
    return ensureFound(user, 'User');
  }

  update(id: string, data: Prisma.UserUpdateInput) {
    return userRepository.update(id, data);
  }

  remove(id: string) {
    return userRepository.delete(id);
  }
}

export const userService = new UserService();

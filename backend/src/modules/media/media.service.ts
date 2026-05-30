import { Prisma } from '@prisma/client';

import { prisma } from '../../config/prisma';
import { AppError } from '../../utils/AppError';

export class MediaService {
  list() {
    return prisma.media.findMany();
  }

  async getById(id: string) {
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) {
      throw new AppError('Media not found', 404);
    }
    return media;
  }

  create(data: Prisma.MediaCreateInput) {
    return prisma.media.create({ data });
  }

  update(id: string, data: Prisma.MediaUpdateInput) {
    return prisma.media.update({ where: { id }, data });
  }

  remove(id: string) {
    return prisma.media.delete({ where: { id } });
  }
}

export const mediaService = new MediaService();

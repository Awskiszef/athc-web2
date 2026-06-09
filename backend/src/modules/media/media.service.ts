import { Prisma } from '@prisma/client';

import { prisma } from '../../config/prisma';
import { ensureFound } from '../../utils/ensureFound';

export class MediaService {
  list() {
    return prisma.media.findMany();
  }

  async getById(id: string) {
    const media = await prisma.media.findUnique({ where: { id } });
    return ensureFound(media, 'Media');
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

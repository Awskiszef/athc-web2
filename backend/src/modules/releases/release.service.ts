import { Prisma } from '@prisma/client';

import { prisma } from '../../config/prisma';
import { ensureFound } from '../../utils/ensureFound';

export class ReleaseService {
  list() {
    return prisma.release.findMany({ orderBy: { releaseDate: 'desc' }, include: { artist: true } });
  }

  async getById(id: string) {
    const release = await prisma.release.findUnique({ where: { id }, include: { artist: true } });
    return ensureFound(release, 'Release');
  }

  create(data: Prisma.ReleaseCreateInput) {
    return prisma.release.create({ data });
  }

  update(id: string, data: Prisma.ReleaseUpdateInput) {
    return prisma.release.update({ where: { id }, data });
  }

  remove(id: string) {
    return prisma.release.delete({ where: { id } });
  }
}

export const releaseService = new ReleaseService();

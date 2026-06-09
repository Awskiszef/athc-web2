import { Prisma } from '@prisma/client';

import { prisma } from '../../config/prisma';
import { ensureFound } from '../../utils/ensureFound';

export class ArtistService {
  list() {
    return prisma.artist.findMany({ orderBy: { name: 'asc' } });
  }

  async getById(id: string) {
    const artist = await prisma.artist.findUnique({ where: { id }, include: { releases: true } });
    return ensureFound(artist, 'Artist');
  }

  create(data: Prisma.ArtistCreateInput) {
    return prisma.artist.create({ data });
  }

  update(id: string, data: Prisma.ArtistUpdateInput) {
    return prisma.artist.update({ where: { id }, data });
  }

  remove(id: string) {
    return prisma.artist.delete({ where: { id } });
  }
}

export const artistService = new ArtistService();

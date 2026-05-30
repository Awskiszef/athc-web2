import { Prisma } from '@prisma/client';

import { prisma } from '../../config/prisma';
import { AppError } from '../../utils/AppError';

export class ArtistService {
  list() {
    return prisma.artist.findMany({ orderBy: { name: 'asc' } });
  }

  async getById(id: string) {
    const artist = await prisma.artist.findUnique({ where: { id }, include: { releases: true } });
    if (!artist) {
      throw new AppError('Artist not found', 404);
    }
    return artist;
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

import { Prisma } from '@prisma/client';

import { prisma } from '../../config/prisma';
import { AppError } from '../../utils/AppError';

export class ProjectService {
  list() {
    return prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async getById(id: string) {
    const project = await prisma.project.findUnique({ where: { id }, include: { media: true } });
    if (!project) {
      throw new AppError('Project not found', 404);
    }
    return project;
  }

  create(data: Prisma.ProjectCreateInput) {
    return prisma.project.create({ data });
  }

  update(id: string, data: Prisma.ProjectUpdateInput) {
    return prisma.project.update({ where: { id }, data });
  }

  remove(id: string) {
    return prisma.project.delete({ where: { id } });
  }
}

export const projectService = new ProjectService();

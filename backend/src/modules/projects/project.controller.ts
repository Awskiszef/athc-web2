import { Request, Response } from 'express';

import { projectService } from './project.service';

export class ProjectController {
  async list(_req: Request, res: Response): Promise<void> {
    res.json({ data: await projectService.list() });
  }

  async get(req: Request, res: Response): Promise<void> {
    res.json({ data: await projectService.getById(req.params.id) });
  }

  async create(req: Request, res: Response): Promise<void> {
    res.status(201).json({ data: await projectService.create(req.body) });
  }

  async update(req: Request, res: Response): Promise<void> {
    res.json({ data: await projectService.update(req.params.id, req.body) });
  }

  async remove(req: Request, res: Response): Promise<void> {
    await projectService.remove(req.params.id);
    res.status(204).send();
  }
}

export const projectController = new ProjectController();

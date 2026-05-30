import { Request, Response } from 'express';

import { releaseService } from './release.service';

export class ReleaseController {
  async list(_req: Request, res: Response): Promise<void> {
    res.json({ data: await releaseService.list() });
  }

  async get(req: Request, res: Response): Promise<void> {
    res.json({ data: await releaseService.getById(req.params.id) });
  }

  async create(req: Request, res: Response): Promise<void> {
    res.status(201).json({ data: await releaseService.create(req.body) });
  }

  async update(req: Request, res: Response): Promise<void> {
    res.json({ data: await releaseService.update(req.params.id, req.body) });
  }

  async remove(req: Request, res: Response): Promise<void> {
    await releaseService.remove(req.params.id);
    res.status(204).send();
  }
}

export const releaseController = new ReleaseController();

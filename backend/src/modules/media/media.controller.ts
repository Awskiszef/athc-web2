import { Request, Response } from 'express';

import { mediaService } from './media.service';

export class MediaController {
  async list(_req: Request, res: Response): Promise<void> {
    res.json({ data: await mediaService.list() });
  }

  async get(req: Request, res: Response): Promise<void> {
    res.json({ data: await mediaService.getById(req.params.id) });
  }

  async create(req: Request, res: Response): Promise<void> {
    res.status(201).json({ data: await mediaService.create(req.body) });
  }

  async update(req: Request, res: Response): Promise<void> {
    res.json({ data: await mediaService.update(req.params.id, req.body) });
  }

  async remove(req: Request, res: Response): Promise<void> {
    await mediaService.remove(req.params.id);
    res.status(204).send();
  }
}

export const mediaController = new MediaController();

import { Request, Response } from 'express';

import { artistService } from './artist.service';

export class ArtistController {
  async list(_req: Request, res: Response): Promise<void> {
    res.json({ data: await artistService.list() });
  }

  async get(req: Request, res: Response): Promise<void> {
    res.json({ data: await artistService.getById(req.params.id) });
  }

  async create(req: Request, res: Response): Promise<void> {
    res.status(201).json({ data: await artistService.create(req.body) });
  }

  async update(req: Request, res: Response): Promise<void> {
    res.json({ data: await artistService.update(req.params.id, req.body) });
  }

  async remove(req: Request, res: Response): Promise<void> {
    await artistService.remove(req.params.id);
    res.status(204).send();
  }
}

export const artistController = new ArtistController();

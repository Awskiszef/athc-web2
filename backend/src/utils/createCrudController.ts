import { Request, Response } from 'express';

export interface CrudService {
  list(): Promise<unknown>;
  getById(id: string): Promise<unknown>;
  create(data: unknown): Promise<unknown>;
  update(id: string, data: unknown): Promise<unknown>;
  remove(id: string): Promise<unknown>;
}

export interface CrudController {
  list(_req: Request, res: Response): Promise<void>;
  get(req: Request, res: Response): Promise<void>;
  create(req: Request, res: Response): Promise<void>;
  update(req: Request, res: Response): Promise<void>;
  remove(req: Request, res: Response): Promise<void>;
}

export function createCrudController(service: CrudService): CrudController {
  return {
    async list(_req: Request, res: Response): Promise<void> {
      res.json({ data: await service.list() });
    },
    async get(req: Request, res: Response): Promise<void> {
      res.json({ data: await service.getById(req.params.id) });
    },
    async create(req: Request, res: Response): Promise<void> {
      res.status(201).json({ data: await service.create(req.body) });
    },
    async update(req: Request, res: Response): Promise<void> {
      res.json({ data: await service.update(req.params.id, req.body) });
    },
    async remove(req: Request, res: Response): Promise<void> {
      await service.remove(req.params.id);
      res.status(204).send();
    },
  };
}

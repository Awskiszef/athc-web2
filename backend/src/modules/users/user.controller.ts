import { Request, Response } from 'express';

import { userService } from './user.service';

export class UserController {
  async list(_req: Request, res: Response): Promise<void> {
    const users = await userService.list();
    res.json({ data: users });
  }

  async get(req: Request, res: Response): Promise<void> {
    const user = await userService.getById(req.params.id);
    res.json({ data: user });
  }

  async update(req: Request, res: Response): Promise<void> {
    const user = await userService.update(req.params.id, req.body);
    res.json({ data: user });
  }

  async remove(req: Request, res: Response): Promise<void> {
    await userService.remove(req.params.id);
    res.status(204).send();
  }
}

export const userController = new UserController();

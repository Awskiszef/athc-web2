import { Request, Response } from 'express';

import { authService } from './auth.service';

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const { email, password, role } = req.body;
    const user = await authService.register(email, password, role);
    res.status(201).json({ user });
  }

  async login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;
    const tokens = await authService.login(email, password);
    res.json(tokens);
  }

  async refresh(req: Request, res: Response): Promise<void> {
    const { refreshToken } = req.body;
    const tokens = await authService.refresh(refreshToken);
    res.json(tokens);
  }

  async logout(req: Request, res: Response): Promise<void> {
    const { refreshToken } = req.body;
    await authService.logout(refreshToken);
    res.status(204).send();
  }
}

export const authController = new AuthController();

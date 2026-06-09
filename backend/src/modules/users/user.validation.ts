import { z } from 'zod';

export const updateUserSchema = z.object({
  body: z.object({
    email: z.string().email().optional(),
    role: z.enum(['ADMIN', 'TEAM', 'VIEWER']).optional(),
  }),
});

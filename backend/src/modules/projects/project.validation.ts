import { z } from 'zod';

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(255),
    description: z.string().max(2000).nullable().optional(),
    category: z.string().max(100).nullable().optional(),
    status: z.enum(['DRAFT', 'IN_PRODUCTION', 'LIVE', 'ARCHIVED']).optional(),
    coverImage: z.string().url().max(2048).nullable().optional(),
  }),
});

export const updateProjectSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(255).optional(),
    description: z.string().max(2000).nullable().optional(),
    category: z.string().max(100).nullable().optional(),
    status: z.enum(['DRAFT', 'IN_PRODUCTION', 'LIVE', 'ARCHIVED']).optional(),
    coverImage: z.string().url().max(2048).nullable().optional(),
  }),
});

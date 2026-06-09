import { z } from 'zod';

export const createMediaSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(255),
    type: z.enum(['IMAGE', 'VIDEO', 'AUDIO', 'DOCUMENT']),
    url: z.string().url().max(2048),
    projectId: z.string().uuid().nullable().optional(),
  }),
});

export const updateMediaSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(255).optional(),
    type: z.enum(['IMAGE', 'VIDEO', 'AUDIO', 'DOCUMENT']).optional(),
    url: z.string().url().max(2048).optional(),
    projectId: z.string().uuid().nullable().optional(),
  }),
});

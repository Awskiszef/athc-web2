import { z } from 'zod';

export const createReleaseSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(255),
    artist: z.object({
      connect: z.object({ id: z.string().uuid() }),
    }),
    releaseDate: z.string().datetime().nullable().optional(),
    streamingLinks: z.record(z.string().url()).nullable().optional(),
  }),
});

export const updateReleaseSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(255).optional(),
    releaseDate: z.string().datetime().nullable().optional(),
    streamingLinks: z.record(z.string().url()).nullable().optional(),
  }),
});

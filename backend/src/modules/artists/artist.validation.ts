import { z } from 'zod';

export const createArtistSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(255),
    biography: z.string().max(5000).nullable().optional(),
    image: z.string().url().max(2048).nullable().optional(),
    socialLinks: z.record(z.string().url()).nullable().optional(),
  }),
});

export const updateArtistSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(255).optional(),
    biography: z.string().max(5000).nullable().optional(),
    image: z.string().url().max(2048).nullable().optional(),
    socialLinks: z.record(z.string().url()).nullable().optional(),
  }),
});

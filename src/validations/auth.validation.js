
import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().trim().min(2).max(255),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(255)
    .pipe(z.email()),

  password: z.string().min(6).max(128),

  role: z.literal('user').default('user'),
});

export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email()),

  password: z.string().min(1),
});

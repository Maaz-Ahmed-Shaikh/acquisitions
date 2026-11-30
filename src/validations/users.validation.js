import { z } from 'zod';

export const userIdSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/, 'ID must be a valid number')
    .transform(Number)
    .refine(val => val > 0, 'ID must be a positive number'),
});

export const updateUserSchema = z
  .object({
    name: z.string().trim().min(2).max(255).optional(),

    email: z.string().trim().toLowerCase().max(255).pipe(z.email()).optional(),

    role: z.enum(['user', 'admin']).optional(),
  })
  .refine(data => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

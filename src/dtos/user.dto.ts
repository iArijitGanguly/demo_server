import { z } from 'zod';

export const createUserSchema = z.object({
    fullName: z.string().min(1, 'Full Name shoud have contain 1 character').max(100, 'Full Name hsoul have contenined max of 100 characters'),
    email: z.email()
});

export const getUserByIdParamsSchema = z.object({
  id: z.coerce.number().int().positive()
});

export const getUsersQuerySchema = z.object({
  email: z.email().optional()
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
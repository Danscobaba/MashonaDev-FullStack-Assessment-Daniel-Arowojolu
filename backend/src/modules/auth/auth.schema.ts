import { z } from 'zod';

export const registerSchema = {
  body: z.object({
    email: z.email(),
    firstName: z.string().trim().min(2).max(120),
    lastName: z.string().trim().min(2).max(120),
    password: z
      .string()
      .min(8)
      .max(72)
      .regex(/[A-Z]/, 'Password must include at least one uppercase character')
      .regex(/[a-z]/, 'Password must include at least one lowercase character')
      .regex(/[0-9]/, 'Password must include at least one number'),
    phoneNumber: z.string().trim().min(10).max(20),
  }),
};

export const loginSchema = {
  body: z.object({
    email: z.email(),
    password: z.string().min(8).max(72),
  }),
};

export type RegisterInput = z.infer<typeof registerSchema.body>;
export type LoginInput = z.infer<typeof loginSchema.body>;

import z from 'zod';
import { createZodDto } from 'nestjs-zod';

export const userResponseSchema = z.object({
  _id: z.preprocess((val) => String(val), z.string()),
  name: z.string(),
  email: z.string(),
  role: z.enum(['user', 'admin']),
});

export class UserResponseDto extends createZodDto(userResponseSchema) {}

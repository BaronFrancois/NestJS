import z from 'zod';
import { createZodDto } from 'nestjs-zod';

const createUserBodyDtoSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(9),
  role: z.enum(['user', 'admin']).optional().default('user'),
});

export class CreateUserBodyDto extends createZodDto(createUserBodyDtoSchema) {}

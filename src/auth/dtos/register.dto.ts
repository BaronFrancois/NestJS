import z from 'zod';
import { createZodDto } from 'nestjs-zod';

const registerDtoSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(9),
});

export class RegisterDto extends createZodDto(registerDtoSchema) {}

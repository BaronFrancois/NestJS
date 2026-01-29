import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

const loginDtoSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
});

export class LoginDto extends createZodDto(loginDtoSchema) {}

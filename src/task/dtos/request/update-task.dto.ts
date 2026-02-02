import z from 'zod';
import { createZodDto } from 'nestjs-zod';

const updateTaskBodyDtoSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.enum(['todo', 'in_progress', 'done']).optional(),
});

export class UpdateTaskBodyDto extends createZodDto(updateTaskBodyDtoSchema) {}

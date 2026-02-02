import z from 'zod';
import { createZodDto } from 'nestjs-zod';

const createTaskBodyDtoSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(['todo', 'in_progress', 'done']).optional().default('todo'),
});

export class CreateTaskBodyDto extends createZodDto(createTaskBodyDtoSchema) {}

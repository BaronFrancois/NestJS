import z from 'zod';
import { createZodDto } from 'nestjs-zod';

const taskQueryDtoSchema = z.object({
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(100).optional().default(10),
  status: z.enum(['todo', 'in_progress', 'done']).optional(),
});

export class TaskQueryDto extends createZodDto(taskQueryDtoSchema) {}

import z from 'zod';
import { createZodDto } from 'nestjs-zod';

const createArticleBodyDtoSchema = z.object({
  title: z.string(),
  content: z.string(),
  published: z.boolean().optional(),
});

export class CreateArticleBodyDto extends createZodDto(createArticleBodyDtoSchema) {}

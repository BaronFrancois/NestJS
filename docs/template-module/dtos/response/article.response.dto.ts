import z from 'zod';
import { createZodDto } from 'nestjs-zod';

export const articleResponseSchema = z.object({
  title: z.string(),
  content: z.string(),
  published: z.boolean(),
});

export class ArticleResponseDto extends createZodDto(articleResponseSchema) {}

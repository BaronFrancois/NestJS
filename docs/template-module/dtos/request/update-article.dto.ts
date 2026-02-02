import z from 'zod';
import { createZodDto } from 'nestjs-zod';
import { articleIdSchema } from './common.dto';

const updateArticleBodyDtoSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
  published: z.boolean().optional(),
});

export class UpdateArticleBodyDto extends createZodDto(updateArticleBodyDtoSchema) {}
export class UpdateArticleParamsDto extends createZodDto(
  z.object({ id: articleIdSchema }),
) {}

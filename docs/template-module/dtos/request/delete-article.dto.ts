import { createZodDto } from 'nestjs-zod';
import z from 'zod';
import { articleIdSchema } from './common.dto';

export class DeleteArticleParamsDto extends createZodDto(
  z.object({ id: articleIdSchema }),
) {}

import z from 'zod';
import { createZodDto } from 'nestjs-zod';
import { Types } from 'mongoose';

const taskParamsDtoSchema = z.object({
  id: z.string().transform((val) => new Types.ObjectId(val)),
});

export class TaskParamsDto extends createZodDto(taskParamsDtoSchema) {}

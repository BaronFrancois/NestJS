import { Types } from 'mongoose';
import z from 'zod';

export const articleIdSchema = z
  .string()
  .transform((val) => new Types.ObjectId(val));

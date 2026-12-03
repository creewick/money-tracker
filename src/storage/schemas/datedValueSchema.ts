import { z } from 'zod';

export const datedValueTuple = z.tuple([z.string(), z.number()]);

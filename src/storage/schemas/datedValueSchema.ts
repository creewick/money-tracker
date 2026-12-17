import * as z from 'zod/mini';

export const datedValueTuple = z.tuple([z.string(), z.number()]);

import * as z from 'zod/mini';

export const storedTipsSchema = z.object({ v: z.literal(1), closed: z.array(z.string()) });

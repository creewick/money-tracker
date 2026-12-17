import * as z from 'zod/mini';

export const storedFoodSchema = z.object({
  v: z.literal(1),
  home: z.array(z.string()),
  out: z.array(z.string()),
});

import * as z from 'zod/mini';

export const storedSummaryLayoutSchema = z.object({
  v: z.literal(1),
  order: z.array(z.string()),
  hidden: z.array(z.string()),
});

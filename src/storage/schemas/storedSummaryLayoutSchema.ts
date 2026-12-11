import { z } from 'zod';

export const storedSummaryLayoutSchema = z.object({
  v: z.literal(1),
  order: z.array(z.string()),
  hidden: z.array(z.string()),
  sizes: z.record(z.string(), z.enum(['small', 'wide', 'large'])).default({}),
});

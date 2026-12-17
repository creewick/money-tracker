import * as z from 'zod/mini';

export const storedOverviewSchema = z.object({
  v: z.literal(1),
  date: z.string(),
  stamp: z.string(),
  id: z.string(),
  variant: z.number(),
  shown: z.array(z.tuple([z.string(), z.string()])),
  variants: z.record(z.string(), z.number()),
});

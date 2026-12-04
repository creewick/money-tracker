import { z } from 'zod';

export const storedLockoutSchema = z.object({
  v: z.literal(1),
  failures: z.number().int().nonnegative(),
  until: z.number().nonnegative(),
});

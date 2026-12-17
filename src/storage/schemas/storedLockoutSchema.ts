import * as z from 'zod/mini';

export const storedLockoutSchema = z.object({
  v: z.literal(1),
  failures: z.int().check(z.nonnegative()),
  until: z.number().check(z.nonnegative()),
});

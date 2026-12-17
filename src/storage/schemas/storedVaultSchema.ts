import * as z from 'zod/mini';

export const storedVaultSchema = z.object({
  v: z.literal(1),
  salt: z.string(),
  wrappedKey: z.string(),
  check: z.string(),
  lockAfter: z.nullable(z.number().check(z.nonnegative())),
});

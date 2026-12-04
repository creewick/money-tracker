import { z } from 'zod';

export const storedVaultSchema = z.object({
  v: z.literal(1),
  salt: z.string(),
  wrappedKey: z.string(),
  check: z.string(),
  lockAfter: z.number().nonnegative().nullable(),
});

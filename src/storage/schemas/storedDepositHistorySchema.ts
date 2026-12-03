import { z } from 'zod';
import { datedValueTuple } from './datedValueSchema';

export const storedDepositHistorySchema = z.object({
  v: z.literal(1),
  b: z.array(datedValueTuple),
  i: z.array(datedValueTuple),
});

export type StoredDepositHistory = z.infer<typeof storedDepositHistorySchema>;

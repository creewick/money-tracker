import * as z from 'zod/mini';
import { datedValueTuple } from './datedValueSchema';

const operationType = z.enum([
  'own_in',
  'own_out',
  'transfer',
  'topup',
  'buy',
  'cash',
  'credit',
  'other',
]);

export const storedCardMonthSchema = z.object({
  v: z.literal(1),
  o: z.array(z.tuple([z.string(), z.number(), operationType, z.string(), z.string(), z.int()])),
  b: z.array(datedValueTuple),
  s: z.array(z.tuple([z.string(), z.string(), z.nullable(z.number()), z.nullable(z.number())])),
});

export type StoredCardMonth = z.infer<typeof storedCardMonthSchema>;

import { z } from 'zod';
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
  o: z.array(
    z.tuple([z.string(), z.number(), operationType, z.string(), z.string(), z.number().int()]),
  ),
  b: z.array(datedValueTuple),
  s: z.array(z.tuple([z.string(), z.string(), z.number().nullable(), z.number().nullable()])),
});

export type StoredCardMonth = z.infer<typeof storedCardMonthSchema>;

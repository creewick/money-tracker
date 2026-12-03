import { z } from 'zod';
import type { Account } from '../../domain/accounts/Account';
import { ACCOUNT_ICONS } from '../../domain/accounts/ACCOUNT_ICONS';
import { PALETTE } from '../../domain/palette/PALETTE';

const paletteIds = PALETTE.map((color) => color.id);

export const accountSchema = z.object({
  id: z.string(),
  kind: z.enum(['card', 'deposit']),
  bank: z.enum(['kaspi']),
  name: z.string(),
  identifier: z.string().nullable(),
  inBudget: z.boolean(),
  color: z.enum(paletteIds),
  icon: z.enum(ACCOUNT_ICONS),
  balance: z.object({ date: z.string(), value: z.number() }).nullable(),
}) satisfies z.ZodType<Account>;

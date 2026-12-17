import * as z from 'zod/mini';
import type { Account } from '../../domain/accounts/Account';
import { BANK_IDS } from '../../domain/banks/BANK_IDS';
import { ACCOUNT_ICONS } from '../../domain/accounts/ACCOUNT_ICONS';
import { PALETTE } from '../../domain/palette/PALETTE';

const paletteIds = PALETTE.map((color) => color.id);

export const accountSchema = z.object({
  id: z.string(),
  kind: z.enum(['card', 'deposit']),
  bank: z.enum(BANK_IDS),
  name: z.string(),
  identifier: z.nullable(z.string()),
  inBudget: z.boolean(),
  color: z.enum(paletteIds),
  icon: z.enum(ACCOUNT_ICONS),
  balance: z.nullable(z.object({ date: z.string(), value: z.number() })),
}) satisfies z.ZodMiniType<Account>;

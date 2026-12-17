import * as z from 'zod/mini';
import type { MerchantSettings } from '../../domain/merchants/MerchantSettings';

const edit = z.object({
  name: z.exactOptional(z.string()),
  showInTrends: z.exactOptional(z.boolean()),
});

export const merchantSettingsSchema = z.object({
  edits: z.record(z.string(), edit),
}) satisfies z.ZodMiniType<MerchantSettings>;

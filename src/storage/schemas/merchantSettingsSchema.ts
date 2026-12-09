import { z } from 'zod';
import type { MerchantSettings } from '../../domain/merchants/MerchantSettings';

const edit = z.object({
  name: z.string().exactOptional(),
  showInTrends: z.boolean().exactOptional(),
});

export const merchantSettingsSchema = z.object({
  edits: z.record(z.string(), edit),
}) satisfies z.ZodType<MerchantSettings>;

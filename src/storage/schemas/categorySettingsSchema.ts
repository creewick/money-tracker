import * as z from 'zod/mini';
import type { CategorySettings } from '../../domain/categories/CategorySettings';
import { PALETTE } from '../../domain/palette/PALETTE';
import type { IconName } from '../../ui/icons/IconName';
import { isIconName } from '../../ui/icons/isIconName';

const color = z.enum(PALETTE.map((c) => c.id));
const icon = z.custom<IconName>(isIconName);
const edit = z.object({
  name: z.exactOptional(z.string()),
  color: z.exactOptional(color),
  icon: z.exactOptional(icon),
  required: z.exactOptional(z.boolean()),
  showInTrends: z.exactOptional(z.boolean()),
});
const category = z.object({
  id: z.string(),
  name: z.string(),
  kind: z.enum(['expense', 'income', 'internal']),
  color,
  icon,
  required: z.boolean(),
  builtin: z.boolean(),
  showInTrends: z.exactOptional(z.boolean()),
});

export const categorySettingsSchema = z.object({
  edits: z.record(z.string(), edit),
  deleted: z.array(z.string()),
  created: z.array(category),
  order: z.exactOptional(z.array(z.string())),
}) satisfies z.ZodMiniType<CategorySettings>;

import { z } from 'zod';
import type { CategorySettings } from '../../domain/categories/CategorySettings';
import { PALETTE } from '../../domain/palette/PALETTE';
import type { IconName } from '../../ui/icons/IconName';
import { isIconName } from '../../ui/icons/isIconName';

const color = z.enum(PALETTE.map((c) => c.id));
const icon = z.custom<IconName>(isIconName);
const edit = z.object({
  name: z.string().exactOptional(),
  color: color.exactOptional(),
  icon: icon.exactOptional(),
  required: z.boolean().exactOptional(),
  showInTrends: z.boolean().exactOptional(),
});
const category = z.object({
  id: z.string(),
  name: z.string(),
  kind: z.enum(['expense', 'income', 'internal']),
  color,
  icon,
  required: z.boolean(),
  builtin: z.boolean(),
  showInTrends: z.boolean().exactOptional(),
});

export const categorySettingsSchema = z.object({
  edits: z.record(z.string(), edit),
  deleted: z.array(z.string()),
  created: z.array(category),
  order: z.array(z.string()).exactOptional(),
}) satisfies z.ZodType<CategorySettings>;

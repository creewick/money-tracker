import { z } from 'zod';
import type { OperationOverrides } from '../../domain/overrides/OperationOverrides';

const map = z.record(z.string(), z.string());

export const overridesSchema = z.object({
  categories: map,
  merchants: map,
  notes: map,
}) satisfies z.ZodType<OperationOverrides>;

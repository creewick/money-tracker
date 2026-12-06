import { z } from 'zod';
import type { Plan } from '../../domain/plans/Plan';
import { PLAN_REPEATS } from '../../domain/plans/PLAN_REPEATS';

const plan = z.object({
  id: z.string(),
  name: z.string(),
  amount: z.number(),
  categoryId: z.string(),
  repeat: z.enum(PLAN_REPEATS),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  merchantKey: z.string(),
  averaged: z.boolean(),
  earlierOnDayOff: z.boolean(),
  laterOnDayOff: z.boolean().default(false),
}) satisfies z.ZodType<Plan>;

export const storedPlansSchema = z.object({
  v: z.literal(1),
  plans: z.array(plan),
  hidden: z.array(z.string()).exactOptional(),
});

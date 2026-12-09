import { merchantKeyOfSubject } from '../../domain/trends/merchantKeyOfSubject';
import { weekdayOfSubject } from '../../domain/trends/weekdayOfSubject';
import { categoryLookup } from '../../ui/categoryLookup';
import { FIXED_APPEARANCES, WEEKDAY_APPEARANCE } from './FIXED_APPEARANCES';
import type { LookContext } from './LookContext';
import { merchantAppearance } from './merchantAppearance';
import type { TrendAppearance } from './TrendAppearance';

export function subjectAppearance(subject: string, ctx: LookContext): TrendAppearance {
  const fixed = FIXED_APPEARANCES[subject];
  if (fixed !== undefined) return fixed;
  if (weekdayOfSubject(subject) !== null) return WEEKDAY_APPEARANCE;
  const key = merchantKeyOfSubject(subject);
  return key === null ? categoryLookup(ctx.categories)(subject) : merchantAppearance(key, ctx);
}

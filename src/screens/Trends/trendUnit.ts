import { plural } from '../../domain/format/plural';
import type { TrendKind } from '../../domain/trends/Trend';
import { PURCHASE_FORMS, TENGE_UNIT } from './TREND_TEXTS';

export function trendUnit(kind: TrendKind, amount: number): string {
  return kind === 'count' ? plural(Math.round(amount), PURCHASE_FORMS) : TENGE_UNIT;
}

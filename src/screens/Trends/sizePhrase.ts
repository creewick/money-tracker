import { NBSP } from '../../domain/format/NBSP';
import { PERCENT_PREPOSITION } from './TREND_TEXTS';

const STARTS_WITH_DIGIT = /^\d/;

export function sizePhrase(size: string): string {
  return STARTS_WITH_DIGIT.test(size) ? `${PERCENT_PREPOSITION}${NBSP}${size}` : size;
}

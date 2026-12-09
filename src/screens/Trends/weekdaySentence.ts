import { changeSize } from '../../domain/trends/changeSize';
import type { Trend } from '../../domain/trends/Trend';
import { weekdayOfSubject } from '../../domain/trends/weekdayOfSubject';
import { sizePhrase } from './sizePhrase';
import { NOTHING_MARK, NOTHING_SENTENCES } from './TREND_TEXTS';
import { LAST_WEEKDAY_PHRASES } from './WEEKDAY_TEXTS';

const UNUSUAL_DAY = 'в этот день недели';

export function weekdaySentence({ categoryId, change }: Trend): string {
  const when = LAST_WEEKDAY_PHRASES[weekdayOfSubject(categoryId) ?? 0] ?? '';
  const size = changeSize(change, NOTHING_MARK);
  if (size === NOTHING_MARK) return `${capitalize(when)} ${NOTHING_SENTENCES.weekday}`;
  const direction = change > 0 ? 'больше' : 'меньше';
  return `${capitalize(when)} траты были ${sizePhrase(size)} ${direction}, чем обычно ${UNUSUAL_DAY}.`;
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

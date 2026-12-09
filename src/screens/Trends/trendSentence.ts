import { changeSize } from '../../domain/trends/changeSize';
import type { Trend } from '../../domain/trends/Trend';
import { sizePhrase } from './sizePhrase';
import {
  NOTHING_MARK,
  NOTHING_SENTENCES,
  SENTENCE_SUBJECTS,
  STEADY_SENTENCES,
} from './TREND_TEXTS';
import { weekdaySentence } from './weekdaySentence';

export function trendSentence(trend: Trend): string {
  const { steady, change, kind } = trend;
  if (kind === 'weekday') return weekdaySentence(trend);
  if (steady) return STEADY_SENTENCES[kind];
  const size = changeSize(change, NOTHING_MARK);
  if (size === NOTHING_MARK) return NOTHING_SENTENCES[kind];
  const direction = change > 0 ? 'больше' : 'меньше';
  return `${SENTENCE_SUBJECTS[kind]} ${direction} ${sizePhrase(size)}.`;
}

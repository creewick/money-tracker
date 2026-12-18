import { bindShortWords } from './bindShortWords';
import type { OverviewText } from './OverviewText';
import { periodBalanceSentence } from './periodBalanceSentence';
import { periodChangeSentence } from './periodChangeSentence';
import type { PeriodFacts } from './PeriodFacts';
import { periodHeadline } from './periodHeadline';
import { periodShiftSentence } from './periodShiftSentence';
import { periodTopSentence } from './periodTopSentence';

export function periodOverview(facts: PeriodFacts): OverviewText {
  const main =
    periodShiftSentence(facts) ?? periodChangeSentence(facts) ?? periodTopSentence(facts);
  const text = [periodBalanceSentence(facts.totals), main]
    .filter((part) => part !== null)
    .join(' ');
  return { title: periodHeadline(facts), text: bindShortWords(text) };
}

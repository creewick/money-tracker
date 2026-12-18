import type { PeriodFacts } from '../../domain/overview/PeriodFacts';
import type { ArrangedCard } from './ArrangedCard';
import type { SummaryInput } from './cards/SummaryInput';
import type { PeriodChoice } from './period/PeriodChoice';

export type SummaryContent = {
  input: SummaryInput;
  entries: readonly ArrangedCard[];
  choice: PeriodChoice;
  facts: PeriodFacts | null;
};

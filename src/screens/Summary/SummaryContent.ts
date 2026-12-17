import type { ArrangedCard } from './ArrangedCard';
import type { SummaryInput } from './cards/SummaryInput';

export type SummaryContent = { input: SummaryInput; entries: readonly ArrangedCard[] };

import type { ArrangedCard } from '../ArrangedCard';

export type SummaryBodyProps = {
  entries: readonly ArrangedCard[];
  editing: boolean;
  onEdit: () => void;
};

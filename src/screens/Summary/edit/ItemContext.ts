import type { ArrangedCard } from '../ArrangedCard';
import type { Drag } from '../../../ui/Reorder/Drag';

export type ItemContext = {
  items: readonly ArrangedCard[];
  editing: boolean;
  onEdit: () => void;
  drag: Drag;
};

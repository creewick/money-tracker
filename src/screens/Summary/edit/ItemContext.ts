import type { ArrangedCard } from '../ArrangedCard';
import type { CardDrag } from './useCardDrag';

export type ItemContext = {
  items: readonly ArrangedCard[];
  editing: boolean;
  onEdit: () => void;
  drag: CardDrag;
};

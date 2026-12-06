import type { ArrangedCard } from '../ArrangedCard';
import { CardItemView } from './CardItemView';
import type { ItemContext } from './ItemContext';

export function cardItemRenderer(context: ItemContext): (item: ArrangedCard) => React.JSX.Element {
  return (item) => <CardItemView key={item.id} context={context} item={item} />;
}

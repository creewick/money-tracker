import type { CardSize } from './CardSize';
import type { SummaryLayout } from './SummaryLayout';

export function resizeCard(layout: SummaryLayout, id: string, size: CardSize): SummaryLayout {
  return { ...layout, sizes: { ...layout.sizes, [id]: size } };
}

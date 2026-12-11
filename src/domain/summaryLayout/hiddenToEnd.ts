import { arrangeIds } from './arrangeIds';
import type { SummaryLayout } from './SummaryLayout';

export function hiddenToEnd(layout: SummaryLayout, ids: readonly string[]): SummaryLayout {
  const order = arrangeIds(ids, layout);
  const shown = order.filter((id) => !layout.hidden.includes(id));
  const hidden = order.filter((id) => layout.hidden.includes(id));
  return { ...layout, order: [...shown, ...hidden] };
}

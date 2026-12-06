import type { SummaryLayout } from './SummaryLayout';

export function toggleCardHidden(layout: SummaryLayout, id: string): SummaryLayout {
  const hidden = layout.hidden.includes(id)
    ? layout.hidden.filter((other) => other !== id)
    : [...layout.hidden, id];
  return { ...layout, hidden };
}

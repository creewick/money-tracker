import type { PlannedProps } from './PlannedProps';

type Input = Pick<PlannedProps, 'view' | 'onView'> & { date: string };

export function pickDay({ view, onView, date }: Input): () => void {
  return () => {
    onView({ month: view.month, day: view.day === date ? null : date });
  };
}

import type { DayFlow } from '../../domain/plans/scheduleDays';
import type { PlannedProps } from './PlannedProps';

type DayState = Record<`data-${string}`, string | boolean | undefined>;
type Input = Pick<PlannedProps, 'input' | 'view'> & { date: string; flow: DayFlow | undefined };

export function dayState({ input, view, date, flow }: Input): DayState {
  const { today } = input;
  const selected = view.day === date;
  return {
    'data-flow': flow,
    'data-gone': date < today,
    'data-today': date === today,
    'data-selected': selected,
  };
}

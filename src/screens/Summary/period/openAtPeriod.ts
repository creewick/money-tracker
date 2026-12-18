import type { Screen } from '../../../app/Screen';
import type { Period } from '../../../domain/period/Period';

type Open = (screen: Screen) => void;

export function openAtPeriod(open: Open, { kind, id }: Period): Open {
  if (kind === 'year') return open;
  return (screen) => {
    open({ ...screen, month: id });
  };
}

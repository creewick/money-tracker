import type { DatedValue } from '../../domain/dates/DatedValue';

export function fromDatedTuple([date, value]: readonly [string, number]): DatedValue {
  return { date, value };
}

import type { DatedValue } from '../../domain/dates/DatedValue';

export function toDatedTuple({ date, value }: DatedValue): [string, number] {
  return [date, value];
}

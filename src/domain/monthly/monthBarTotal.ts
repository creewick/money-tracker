import type { MonthBar } from './MonthBar';

export function monthBarTotal({ value, rest }: MonthBar): number {
  return value + rest;
}

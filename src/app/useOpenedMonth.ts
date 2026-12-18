import { useContext } from 'react';
import { monthOf } from '../domain/dates/monthOf';
import { OpenedMonthContext } from './OpenedMonthContext';

export function useOpenedMonth(today: string): string {
  return useContext(OpenedMonthContext) ?? monthOf(today);
}

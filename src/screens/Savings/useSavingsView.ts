import { useState } from 'react';
import { firstDepositMonth } from '../../domain/savings/firstDepositMonth';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import { TWO_COLUMNS_QUERY } from '../../ui/TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../../ui/useMediaQuery';
import { useMonthsPaging } from '../Months/useMonthsPaging';
import type { SavingsInput } from './SavingsInput';
import type { SavingsViewProps } from './SavingsViewProps';

export function useSavingsView(input: SavingsInput): SavingsViewProps {
  const [span, setSpan] = useState<MonthSpan>('half');
  const first = firstDepositMonth(input.ledger, input.today);
  const paging = useMonthsPaging({ first, today: input.today }, span);
  return { input, span, setSpan, ...paging, wide: useMediaQuery(TWO_COLUMNS_QUERY) };
}

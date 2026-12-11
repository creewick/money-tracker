import type { SavingsBasis } from '../../domain/savings/SavingsBasis';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import type { MonthsPaging } from '../Months/MonthsPaging';
import type { SavingsInput } from './SavingsInput';

export type SavingsViewProps = Pick<MonthsPaging, 'pages' | 'page' | 'setPage'> & {
  input: SavingsInput;
  basis: SavingsBasis;
  span: MonthSpan;
  setSpan: (span: MonthSpan) => void;
  selected: string | null;
  setSelected: (date: string | null) => void;
  wide: boolean;
};

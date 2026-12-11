import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import type { MonthsPaging } from '../Months/MonthsPaging';
import type { SavingsInput } from './SavingsInput';

export type SavingsViewProps = MonthsPaging & {
  input: SavingsInput;
  span: MonthSpan;
  setSpan: (span: MonthSpan) => void;
  wide: boolean;
};

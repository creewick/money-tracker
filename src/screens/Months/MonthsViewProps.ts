import type { MonthKind } from '../../domain/monthly/MonthKind';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import type { MonthsData } from './MonthsData';

export type MonthsViewProps = {
  kind: MonthKind;
  data: MonthsData;
  span: MonthSpan;
  setSpan: (span: MonthSpan) => void;
  pages: readonly string[];
  page: string;
  setPage: (page: string) => void;
  selected: number | null;
  setSelected: (index: number | null) => void;
  wide: boolean;
};

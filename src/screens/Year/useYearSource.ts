import { useMerchants } from '../../state/useMerchants';
import { useSummaryInput } from '../Summary/useSummaryInput';
import type { YearSource } from './YearSource';
import { yearSourceOf } from './yearSourceOf';

export function useYearSource(): YearSource | null {
  const input = useSummaryInput();
  const merchants = useMerchants();
  return input === null ? null : yearSourceOf(input, merchants);
}

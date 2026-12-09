import { useNavigation } from '../../app/useNavigation';
import { useHiddenMerchants } from '../../state/useHiddenMerchants';
import type { SummarySource } from './SummarySource';
import { useLedgerParts } from './useLedgerParts';

export function useSummarySource(): SummarySource {
  const { open } = useNavigation();
  return { ...useLedgerParts(), hiddenMerchants: useHiddenMerchants(), open };
}

import { useNavigation } from '../../app/useNavigation';
import { useFoodSettings } from '../../state/useFoodSettings';
import { useHiddenMerchants } from '../../state/useHiddenMerchants';
import type { SummarySource } from './SummarySource';
import { useLedgerParts } from './useLedgerParts';

export function useSummarySource(): SummarySource {
  const { open } = useNavigation();
  const parts = { hiddenMerchants: useHiddenMerchants(), foodSettings: useFoodSettings() };
  return { ...useLedgerParts(), ...parts, open };
}

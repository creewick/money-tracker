import { useNavigation } from '../../app/useNavigation';
import { accountsState } from '../../state/accountsState';
import { useLedgerData } from '../../state/useLedgerData';
import { localToday } from '../../state/localToday';
import { useCategories } from '../../state/useCategories';
import { useValueStore } from '../../state/useValueStore';
import type { SummaryInput } from './cards/SummaryInput';

export function useSummaryInput(): SummaryInput | null {
  const accounts = useValueStore(accountsState);
  const data = useLedgerData();
  const categories = useCategories();
  const { open } = useNavigation();
  if (data === null) return null;
  return { ledger: { accounts, ...data }, today: localToday(), categories, open };
}

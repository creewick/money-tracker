import { useNavigation } from '../../app/useNavigation';
import { accountsState } from '../../state/accountsState';
import { localToday } from '../../state/localToday';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import { useCategories } from '../../state/useCategories';
import { useLedgerData } from '../../state/useLedgerData';
import { useValueStore } from '../../state/useValueStore';
import type { SummaryInput } from './cards/SummaryInput';

export function useSummaryInput(): SummaryInput | null {
  const accounts = useValueStore(accountsState);
  const data = useLedgerData();
  const categories = useCategories();
  const forecast = useBalanceForecast();
  const { open } = useNavigation();
  if (data === null) return null;
  return { ledger: { accounts, ...data }, today: localToday(), categories, forecast, open };
}

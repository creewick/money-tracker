import { useNavigation } from '../../app/useNavigation';
import { useAccounts } from '../../state/useAccounts';
import { localToday } from '../../state/localToday';
import { useBalanceForecast } from '../../state/useBalanceForecast';
import { useCategories } from '../../state/useCategories';
import { useLedgerData } from '../../state/useLedgerData';
import type { SummaryInput } from './cards/SummaryInput';

export function useSummaryInput(): SummaryInput | null {
  const accounts = useAccounts();
  const data = useLedgerData();
  const categories = useCategories();
  const forecast = useBalanceForecast();
  const { open } = useNavigation();
  if (data === null) return null;
  return { ledger: { accounts, ...data }, today: localToday(), categories, forecast, open };
}

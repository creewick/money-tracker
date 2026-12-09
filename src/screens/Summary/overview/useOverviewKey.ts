import { accountsState } from '../../../state/accountsState';
import { categorySettingsState } from '../../../state/categorySettingsState';
import { hiddenRecurringState } from '../../../state/hiddenRecurringState';
import { ledgerDataState } from '../../../state/ledgerDataState';
import { merchantSettingsState } from '../../../state/merchantSettingsState';
import { localToday } from '../../../state/localToday';
import { overridesState } from '../../../state/overridesState';
import { plansState } from '../../../state/plansState';
import { useValueStore } from '../../../state/useValueStore';

export function useOverviewKey(): readonly unknown[] {
  const data = [useValueStore(accountsState), useValueStore(ledgerDataState)];
  const edits = [useValueStore(overridesState), useValueStore(categorySettingsState)];
  const merchants = useValueStore(merchantSettingsState);
  const plans = [useValueStore(plansState), useValueStore(hiddenRecurringState)];
  return [...data, ...edits, merchants, ...plans, localToday()];
}

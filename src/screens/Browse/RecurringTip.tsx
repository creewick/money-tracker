import { useTipFacts } from '../../state/useTipFacts';
import { useTipOpen } from '../../state/useTipOpen';
import { FoundRecurringTip } from './FoundRecurringTip';

export function RecurringTip(): React.JSX.Element | null {
  const { operations } = useTipFacts();
  const sorting = useTipOpen('unsorted');
  const open = useTipOpen('recurring');
  return open && !sorting && operations > 0 ? <FoundRecurringTip /> : null;
}

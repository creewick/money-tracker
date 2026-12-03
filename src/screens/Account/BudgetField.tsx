import { SwitchField } from '../../ui/Form/SwitchField';
import type { AccountSectionProps } from './AccountSectionProps';

export function BudgetField({ account, update }: AccountSectionProps): React.JSX.Element {
  const toggle = (inBudget: boolean): void => {
    update({ inBudget });
  };
  return <SwitchField label="Учитывать в бюджете" checked={account.inBudget} onChange={toggle} />;
}

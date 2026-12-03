import { accountTypeName } from '../../domain/accounts/accountTypeName';
import { FormGroup } from '../../ui/Form/FormGroup';
import { InfoField } from '../../ui/Form/InfoField';
import type { AccountSectionProps } from './AccountSectionProps';
import { BudgetField } from './BudgetField';
import { NameField } from './NameField';

export function AccountFields(props: AccountSectionProps): React.JSX.Element {
  return (
    <FormGroup>
      <InfoField label="Тип" value={accountTypeName(props.account)} />
      <NameField {...props} />
      <BudgetField {...props} />
    </FormGroup>
  );
}

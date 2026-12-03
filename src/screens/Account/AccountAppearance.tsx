import { FormGroup } from '../../ui/Form/FormGroup';
import { AccountColorSection } from './AccountColorSection';
import { AccountIconSection } from './AccountIconSection';
import type { AccountSectionProps } from './AccountSectionProps';

export function AccountAppearance(props: AccountSectionProps): React.JSX.Element {
  return (
    <FormGroup>
      <AccountColorSection {...props} />
      <AccountIconSection {...props} />
    </FormGroup>
  );
}

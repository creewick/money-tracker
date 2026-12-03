import type { Account } from '../../domain/accounts/Account';
import { FormGroup } from '../../ui/Form/FormGroup';
import type { AccountChoice } from '../ImportContext';
import { CandidateRow } from './CandidateRow';
import { NewAccountRow } from './NewAccountRow';

type Props = { candidates: readonly Account[]; onChoose: (choice: AccountChoice) => void };

export function AccountPickerList({ candidates, onChoose }: Props): React.JSX.Element {
  return (
    <FormGroup>
      {candidates.map((a) => (
        <CandidateRow key={a.id} account={a} onChoose={onChoose} />
      ))}
      <NewAccountRow onChoose={onChoose} />
    </FormGroup>
  );
}

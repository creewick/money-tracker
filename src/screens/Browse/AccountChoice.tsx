import { AccountPickerSheet } from '../../import/ui/AccountPickerSheet';
import type { useAccountChooser } from '../../import/ui/useAccountChooser';

type Chooser = ReturnType<typeof useAccountChooser>;
type Props = { pending: Chooser['pending']; onChoose: Chooser['answer'] };

export function AccountChoice({ pending, onChoose }: Props): React.JSX.Element | null {
  if (pending === null) return null;
  return <AccountPickerSheet pending={pending} onChoose={onChoose} />;
}

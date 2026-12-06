import { DoneButton } from './DoneButton';

type Props = { editing: boolean; onDone: () => void };

export function EditDone({ editing, onDone }: Props): React.JSX.Element | null {
  return editing ? <DoneButton onClick={onDone} /> : null;
}

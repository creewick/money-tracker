import { FormGroup } from '../Form/FormGroup';
import { ListRow } from '../ListRow/ListRow';

type Props = { title: string; onClick: () => void };

export function DangerButton({ title, onClick }: Props): React.JSX.Element {
  return (
    <FormGroup>
      <ListRow title={title} tone="danger" onClick={onClick} />
    </FormGroup>
  );
}

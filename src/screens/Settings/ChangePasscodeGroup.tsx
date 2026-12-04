import { useOpenScreen } from '../../app/useOpenScreen';
import { FormGroup } from '../../ui/Form/FormGroup';
import { ListRow } from '../../ui/ListRow/ListRow';

export function ChangePasscodeGroup(): React.JSX.Element {
  const change = useOpenScreen({ name: 'changePasscode' });
  return (
    <FormGroup>{<ListRow title="Изменить код-пароль" tone="accent" onClick={change} />}</FormGroup>
  );
}

import { FormGroup } from '../../ui/Form/FormGroup';
import { Section } from '../../ui/Section/Section';
import { AppearanceSwitch } from './AppearanceSwitch';

export function AppearanceSection(): React.JSX.Element {
  return (
    <Section title="Внешний вид" small>
      <FormGroup>
        <AppearanceSwitch field="reduceTransparency" label="Понизить прозрачность" />
        <AppearanceSwitch field="reduceMotion" label="Уменьшить движение" />
      </FormGroup>
    </Section>
  );
}

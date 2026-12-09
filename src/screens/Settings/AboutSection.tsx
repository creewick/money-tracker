import { APP_VERSION } from '../../app/APP_VERSION';
import { FormGroup } from '../../ui/Form/FormGroup';
import { InfoField } from '../../ui/Form/InfoField';
import { Section } from '../../ui/Section/Section';

export function AboutSection(): React.JSX.Element {
  return (
    <Section title="О приложении" small>
      <FormGroup>
        <InfoField label="Версия" value={APP_VERSION} />
      </FormGroup>
    </Section>
  );
}

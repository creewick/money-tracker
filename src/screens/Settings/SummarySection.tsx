import { FormGroup } from '../../ui/Form/FormGroup';
import { ListRow } from '../../ui/ListRow/ListRow';
import { Section } from '../../ui/Section/Section';
import { resetSummaryLayout } from './resetSummaryLayout';

const reset = (): void => {
  void resetSummaryLayout();
};

export function SummarySection(): React.JSX.Element {
  return (
    <Section title="Сводка">
      <FormGroup>
        <ListRow title="Сбросить раскладку" tone="accent" onClick={reset} />
      </FormGroup>
    </Section>
  );
}

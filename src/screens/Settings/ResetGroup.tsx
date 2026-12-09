import { Section } from '../../ui/Section/Section';
import { FormGroup } from '../../ui/Form/FormGroup';
import { ListRow } from '../../ui/ListRow/ListRow';
import { resetSummaryLayout } from './resetSummaryLayout';
import { resetTips } from './resetTips';

const resetLayout = (): void => {
  void resetSummaryLayout();
};

export function ResetGroup(): React.JSX.Element {
  return (
    <Section title="Сброс" small>
      <FormGroup>
        <ListRow title="Сбросить раскладку" tone="accent" onClick={resetLayout} />
        <ListRow title="Сбросить обучение" tone="accent" onClick={resetTips} />
      </FormGroup>
    </Section>
  );
}

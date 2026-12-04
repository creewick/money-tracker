import { DangerButton } from '../../ui/DangerButton/DangerButton';
import { Section } from '../../ui/Section/Section';
import { confirmAndEraseData } from './confirmAndEraseData';

const erase = (): void => {
  void confirmAndEraseData();
};

export function DataSection(): React.JSX.Element {
  return (
    <Section title="Данные">
      <DangerButton title="Удалить все данные" onClick={erase} />
    </Section>
  );
}

import { CategoryGrid } from '../../ui/CategoryGrid/CategoryGrid';
import { FormGroup } from '../../ui/Form/FormGroup';
import { Section } from '../../ui/Section/Section';
import type { FoodGridSource } from './FoodGridSource';
import { foodGridProps } from './foodGridProps';

type Props = FoodGridSource & { title: string };

export function FoodSideGrid({ title, ...source }: Props): React.JSX.Element {
  const grid = <CategoryGrid {...foodGridProps(source)} />;
  return (
    <Section title={title} small>
      <FormGroup>{grid}</FormGroup>
    </Section>
  );
}

import { CategoryGrid } from '../../ui/CategoryGrid/CategoryGrid';
import { Section } from '../../ui/Section/Section';
import type { FoodGridSource } from './FoodGridSource';
import { foodGridProps } from './foodGridProps';

export function FoodSideGrid({
  title,
  ...source
}: FoodGridSource & { title: string }): React.JSX.Element {
  return (
    <Section title={title} small>
      <CategoryGrid {...foodGridProps(source)} />
    </Section>
  );
}

import { isShownInTrends } from '../../domain/categories/isShownInTrends';
import { SwitchField } from '../../ui/Form/SwitchField';
import type { CategorySectionProps } from './CategorySectionProps';
import { showInTrendsToggle } from './showInTrendsToggle';

export function ShowInTrendsField({ category, update }: CategorySectionProps): React.JSX.Element {
  const checked = isShownInTrends(category);
  return (
    <SwitchField
      label="Показывать в трендах"
      checked={checked}
      onChange={showInTrendsToggle(update)}
    />
  );
}

import { canShowInTrends } from '../../domain/categories/canShowInTrends';
import { isTrended } from '../../domain/categories/isTrended';
import { SwitchField } from '../../ui/Form/SwitchField';
import type { CategorySectionProps } from './CategorySectionProps';
import { showInTrendsToggle } from './showInTrendsToggle';

export function ShowInTrendsField({ category, update }: CategorySectionProps): React.JSX.Element {
  return (
    <SwitchField
      label="Показывать в трендах"
      checked={isTrended(category)}
      disabled={!canShowInTrends(category)}
      onChange={showInTrendsToggle(update)}
    />
  );
}

import type { CategorySectionProps } from './CategorySectionProps';

export function showInTrendsToggle(update: CategorySectionProps['update']): (on: boolean) => void {
  return (showInTrends) => {
    update({ showInTrends });
  };
}

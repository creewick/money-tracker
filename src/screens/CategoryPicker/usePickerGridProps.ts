import { createElement } from 'react';
import type { CategoryGridProps } from '../../ui/CategoryGrid/CategoryGridProps';
import { CategoryPickerIcon } from './CategoryPickerIcon';
import { useWheelCategories } from './useWheelCategories';

type Pick = { currentId: string; amount: number; onSelect: (id: string) => void };

const renderIcon = (id: string, selected: boolean): React.JSX.Element =>
  createElement(CategoryPickerIcon, { id, selected });

export function usePickerGridProps(pick: Pick, onAdd: () => void): CategoryGridProps {
  const wheel = useWheelCategories(pick.currentId, pick.amount);
  return { ...wheel, selected: pick.currentId, render: renderIcon, onSelect: pick.onSelect, onAdd };
}

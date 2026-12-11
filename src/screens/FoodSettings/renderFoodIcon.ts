import { createElement, type ReactNode } from 'react';
import { CategoryPickerIcon } from '../CategoryPicker/CategoryPickerIcon';

export function renderFoodIcon(id: string, selected: boolean): ReactNode {
  return createElement(CategoryPickerIcon, { id, selected });
}

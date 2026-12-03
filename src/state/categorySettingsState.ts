import type { CategorySettings } from '../domain/categories/CategorySettings';
import { EMPTY_CATEGORY_SETTINGS } from '../domain/categories/EMPTY_CATEGORY_SETTINGS';
import { createValueStore } from './createValueStore';

export const categorySettingsState = createValueStore<CategorySettings>(EMPTY_CATEGORY_SETTINGS);

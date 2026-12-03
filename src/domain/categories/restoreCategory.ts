import type { CategorySettings } from './CategorySettings';

export function restoreCategory(settings: CategorySettings, id: string): CategorySettings {
  return { ...settings, deleted: settings.deleted.filter((deletedId) => deletedId !== id) };
}

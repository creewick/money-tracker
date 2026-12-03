import type { CategorySettings } from './CategorySettings';

export function deleteCategory(settings: CategorySettings, id: string): CategorySettings {
  const created = settings.created.filter((c) => c.id !== id);
  if (created.length !== settings.created.length) return { ...settings, created };
  return { ...settings, deleted: [...settings.deleted, id] };
}

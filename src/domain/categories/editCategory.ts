import type { CategoryEdit } from './CategoryEdit';
import type { CategorySettings } from './CategorySettings';

export function editCategory(
  settings: CategorySettings,
  id: string,
  edit: CategoryEdit,
): CategorySettings {
  if (settings.created.some((c) => c.id === id)) return editCreated(settings, id, edit);
  return { ...settings, edits: { ...settings.edits, [id]: { ...settings.edits[id], ...edit } } };
}

function editCreated(settings: CategorySettings, id: string, edit: CategoryEdit): CategorySettings {
  const created = settings.created.map((c) => (c.id === id ? { ...c, ...edit } : c));
  return { ...settings, created };
}

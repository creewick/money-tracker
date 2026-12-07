import { createContext } from 'react';
import type { EditMode } from './EditMode';

export const EditModeContext = createContext<EditMode>({
  editing: false,
  onEdit: () => undefined,
});

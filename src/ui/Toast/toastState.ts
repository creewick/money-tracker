import { createValueStore } from '../../state/createValueStore';
import type { ToastMessage } from './ToastMessage';

export const toastState = createValueStore<ToastMessage | null>(null);

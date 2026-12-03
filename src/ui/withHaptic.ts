import { hapticSelection } from '../telegram/hapticSelection';

export function withHaptic<T>(onSelect: (value: T) => void, value: T): () => void {
  return () => {
    hapticSelection();
    onSelect(value);
  };
}

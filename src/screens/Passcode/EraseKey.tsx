import type { PasscodeEntry } from './PasscodeEntry';
import { TextKey } from './TextKey';

export function EraseKey({ entry }: { entry: PasscodeEntry }): React.JSX.Element | null {
  if (entry.code === '' || entry.shaking) return null;
  return <TextKey label="Удалить" onClick={entry.erase} />;
}

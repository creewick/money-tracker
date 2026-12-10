import type { IconName } from '../icons/IconName';

export function iconOf<T extends IconName>(icons: readonly T[], id: string): T | undefined {
  return icons.find((icon) => icon === id);
}

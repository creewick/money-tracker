import { ICON_PATHS } from './ICON_PATHS.generated';
import type { IconName } from './IconName';

export function isIconName(value: unknown): value is IconName {
  return typeof value === 'string' && Object.hasOwn(ICON_PATHS, value);
}

import type { Platforms } from '@twa-dev/types';

/** На десктопе полноэкранный режим разворачивает окно на весь монитор — там он не нужен */
export const MOBILE_PLATFORMS: ReadonlySet<Platforms> = new Set(['ios', 'android', 'android_x']);

import type { WebApp } from '@twa-dev/types';
import { getWebApp } from './getWebApp';
import type { LaunchInfo } from './LaunchInfo';

const UNKNOWN = '—';
const OUTSIDE_TELEGRAM: LaunchInfo = {
  platform: UNKNOWN,
  version: UNKNOWN,
  colorScheme: UNKNOWN,
  userName: UNKNOWN,
};

function fromWebApp(app: WebApp): LaunchInfo {
  const { platform, version, colorScheme, initDataUnsafe } = app;
  return { platform, version, colorScheme, userName: initDataUnsafe.user?.first_name ?? UNKNOWN };
}

export function getLaunchInfo(): LaunchInfo {
  const app = getWebApp();
  return app === null ? OUTSIDE_TELEGRAM : fromWebApp(app);
}

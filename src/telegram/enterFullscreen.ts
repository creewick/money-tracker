import type { WebApp } from '@twa-dev/types';
import { API_VERSIONS } from './apiVersions';
import { MOBILE_PLATFORMS } from './mobilePlatforms';

export function enterFullscreen(app: WebApp): void {
  if (!MOBILE_PLATFORMS.has(app.platform)) return;
  if (!app.isVersionAtLeast(API_VERSIONS.fullscreen) || app.isFullscreen) return;
  app.requestFullscreen();
}

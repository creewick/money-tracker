import type { ComponentType } from 'react';
import { AppLoadError } from './AppLoadError';

export async function loadApp(): Promise<{ default: ComponentType }> {
  try {
    const { App } = await import('./App');
    return { default: App };
  } catch {
    return { default: AppLoadError };
  }
}

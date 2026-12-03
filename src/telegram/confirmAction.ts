import { getWebApp } from './getWebApp';
import { supportsCloudStorage } from './supportsCloudStorage';

export function confirmAction(message: string): Promise<boolean> {
  const app = getWebApp();
  if (!supportsCloudStorage(app)) return Promise.resolve(window.confirm(message));
  return new Promise((resolve) => {
    app.showConfirm(message, resolve);
  });
}

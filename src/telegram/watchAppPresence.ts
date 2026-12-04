import { listen } from '../ui/listen';
import { API_VERSIONS } from './apiVersions';
import { telegramApp } from './telegramApp';

type Presence = { onLeave: () => void; onReturn: () => void };

export function watchAppPresence(presence: Presence): () => void {
  const stops = [watchVisibility(presence), watchTelegram(presence)];
  return () => {
    stops.forEach((stop) => {
      stop();
    });
  };
}

function watchVisibility({ onLeave, onReturn }: Presence): () => void {
  return listen(document, 'visibilitychange', () => {
    if (document.hidden) onLeave();
    else onReturn();
  });
}

function watchTelegram({ onLeave, onReturn }: Presence): () => void {
  const app = telegramApp(API_VERSIONS.activation);
  if (app === null) return () => undefined;
  app.onEvent('deactivated', onLeave);
  app.onEvent('activated', onReturn);
  return () => {
    app.offEvent('deactivated', onLeave);
    app.offEvent('activated', onReturn);
  };
}

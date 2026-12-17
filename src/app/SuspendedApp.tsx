import { lazy, Suspense } from 'react';
import { AppLoading } from './AppLoading';
import { loadApp } from './loadApp';

const LazyApp = lazy(loadApp);

export function SuspendedApp(): React.JSX.Element {
  return <Suspense fallback={<AppLoading />}>{<LazyApp />}</Suspense>;
}

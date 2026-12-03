import { useMemo, useState } from 'react';
import type { Navigation } from './Navigation';
import type { Route } from './Route';
import { routeActions } from './routeActions';

const START: Route = { tab: 'summary', screen: null };

export function useNavigationState(): Navigation {
  const [route, setRoute] = useState<Route>(START);
  const actions = useMemo(() => routeActions(setRoute), []);
  return useMemo(() => ({ ...route, ...actions }), [route, actions]);
}

import { useMemo, useState } from 'react';
import type { Navigation } from './Navigation';
import type { Route } from './Route';
import { routeActions } from './routeActions';

const START: Route = { tab: 'summary', screens: [], leave: 'slide' };

export function useNavigationState(): Navigation {
  const [route, setRoute] = useState<Route>(START);
  const actions = useMemo(() => routeActions(setRoute), []);
  const screen = route.screens.at(-1) ?? null;
  return useMemo(() => ({ ...route, screen, ...actions }), [route, screen, actions]);
}

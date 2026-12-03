import type { Dispatch, SetStateAction } from 'react';
import { hapticSelection } from '../telegram/hapticSelection';
import type { Navigation } from './Navigation';
import type { Route } from './Route';
import type { Screen } from './Screen';
import type { TabId } from './TabId';

type SetRoute = Dispatch<SetStateAction<Route>>;
type RouteActions = Pick<Navigation, 'selectTab' | 'open' | 'back'>;

export function routeActions(setRoute: SetRoute): RouteActions {
  const show = screenSetter(setRoute);
  return {
    selectTab: tabSelector(setRoute),
    open: show,
    back: () => {
      show(null);
    },
  };
}

function tabSelector(setRoute: SetRoute): (tab: TabId) => void {
  return (tab) => {
    hapticSelection();
    setRoute({ tab, screen: null });
  };
}

function screenSetter(setRoute: SetRoute): (screen: Screen | null) => void {
  return (screen) => {
    setRoute((current) => ({ ...current, screen }));
  };
}

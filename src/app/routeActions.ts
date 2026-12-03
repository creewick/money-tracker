import type { Dispatch, SetStateAction } from 'react';
import { bindArg } from '../ui/bindArg';
import { hapticSelection } from '../telegram/hapticSelection';
import type { Navigation } from './Navigation';
import type { Route } from './Route';
import type { Screen } from './Screen';
import type { TabId } from './TabId';

type SetRoute = Dispatch<SetStateAction<Route>>;
type RouteActions = Pick<Navigation, 'selectTab' | 'open' | 'back'>;

export function routeActions(setRoute: SetRoute): RouteActions {
  const change = stackChanger(setRoute);
  return {
    selectTab: tabSelector(setRoute),
    open: (screen) => {
      change((screens) => [...screens, screen]);
    },
    back: bindArg(change, dropLast),
  };
}

function dropLast(screens: Screens): Screens {
  return screens.slice(0, -1);
}

type Screens = readonly Screen[];

function stackChanger(setRoute: SetRoute): (next: (screens: Screens) => Screens) => void {
  return (next) => {
    setRoute((current) => ({ ...current, screens: next(current.screens) }));
  };
}

function tabSelector(setRoute: SetRoute): (tab: TabId) => void {
  return (tab) => {
    hapticSelection();
    setRoute({ tab, screens: [] });
  };
}

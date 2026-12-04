import type { Dispatch, SetStateAction } from 'react';
import { hapticSelection } from '../telegram/hapticSelection';
import type { LeaveMotion } from './LeaveMotion';
import type { Navigation } from './Navigation';
import type { Route } from './Route';
import type { Screen } from './Screen';
import type { TabId } from './TabId';

type SetRoute = Dispatch<SetStateAction<Route>>;
type RouteActions = Pick<Navigation, 'selectTab' | 'open' | 'back' | 'dismiss'>;
type Screens = readonly Screen[];
type StackChange = (next: (screens: Screens) => Screens, leave: LeaveMotion) => void;

export function routeActions(setRoute: SetRoute): RouteActions {
  const change = stackChanger(setRoute);
  return {
    selectTab: tabSelector(setRoute),
    open: opener(change),
    back: popper(change, 'slide'),
    dismiss: popper(change, 'none'),
  };
}

function opener(change: StackChange): (screen: Screen) => void {
  return (screen) => {
    change((screens) => [...screens, screen], 'slide');
  };
}

function popper(change: StackChange, leave: LeaveMotion): () => void {
  return () => {
    change((screens) => screens.slice(0, -1), leave);
  };
}

function stackChanger(setRoute: SetRoute): StackChange {
  return (next, leave) => {
    setRoute((current) => ({ ...current, screens: next(current.screens), leave }));
  };
}

function tabSelector(setRoute: SetRoute): (tab: TabId) => void {
  return (tab) => {
    hapticSelection();
    setRoute({ tab, screens: [], leave: 'slide' });
  };
}

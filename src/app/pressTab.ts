import { scrollTopToStart } from '../ui/Scroller/scrollTopToStart';
import { focusTabSearch } from '../ui/SearchField/focusTabSearch';
import type { Navigation } from './Navigation';
import type { TabId } from './TabId';

export function pressTab(tab: TabId, navigation: Navigation): void {
  if (tab !== navigation.tab) {
    navigation.selectTab(tab);
    return;
  }
  if (scrollTopToStart()) return;
  if (navigation.screen !== null) navigation.back();
  else focusTabSearch();
}

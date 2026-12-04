const TAB_SEARCH_INPUT = '[data-tab-search] input';

export function focusTabSearch(): void {
  document.querySelector<HTMLInputElement>(TAB_SEARCH_INPUT)?.focus();
}

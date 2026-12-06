import { flowVars } from './flowVars';
import type { IndicatorBox } from './IndicatorBox';

type Element = HTMLElement | null;

export function moveIndicator(bar: Element, indicator: Element, animate: boolean): void {
  const tab = currentTab(bar);
  if (tab === null || indicator === null) return;
  const to = { left: tab.offsetLeft, width: tab.offsetWidth };
  const placed = placedBox(indicator);
  if (isPlaced(placed, to)) return;
  if (canFlow(animate, placed, to)) flow(indicator, placed, to);
  else place(indicator, to);
}

function canFlow(
  animate: boolean,
  placed: IndicatorBox | null,
  to: IndicatorBox,
): placed is IndicatorBox {
  return animate && placed !== null && placed.left !== to.left;
}

function isPlaced(placed: IndicatorBox | null, to: IndicatorBox): boolean {
  return placed !== null && placed.left === to.left && placed.width === to.width;
}

function currentTab(bar: Element): HTMLElement | null {
  return bar?.querySelector<HTMLElement>('[aria-current="page"]') ?? null;
}

function placedBox(indicator: HTMLElement): IndicatorBox | null {
  const left = indicator.style.getPropertyValue('--to-left');
  if (left === '') return null;
  return {
    left: Number.parseFloat(left),
    width: Number.parseFloat(indicator.style.getPropertyValue('--to-width')),
  };
}

function setVars(indicator: HTMLElement, vars: Record<string, string>): void {
  Object.entries(vars).forEach(([name, value]) => {
    indicator.style.setProperty(name, value);
  });
}

function place(indicator: HTMLElement, box: IndicatorBox): void {
  setVars(indicator, flowVars(box, box));
  if (!indicator.hasAttribute('data-flow')) indicator.setAttribute('data-flow', 'a');
}

function flow(indicator: HTMLElement, from: IndicatorBox, to: IndicatorBox): void {
  setVars(indicator, flowVars(from, to));
  indicator.setAttribute('data-flow', indicator.dataset.flow === 'a' ? 'b' : 'a');
}

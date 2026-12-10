import { DYNAMIC_TYPE } from './DYNAMIC_TYPE';

export function readBodyTextSize(): number | null {
  const probe = document.createElement('span');
  probe.style.font = DYNAMIC_TYPE.bodyFont;
  document.body.append(probe);
  const size = Number.parseFloat(getComputedStyle(probe).fontSize);
  probe.remove();
  return Number.isFinite(size) ? size : null;
}

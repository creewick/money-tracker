import { isIosWebKit } from './isIosWebKit';
import { readBodyTextSize } from './readBodyTextSize';
import { rootSizeForBody } from './rootSizeForBody';

export function applyDynamicType(): void {
  if (!isIosWebKit()) return;
  const body = readBodyTextSize();
  if (body === null) return;
  document.documentElement.style.fontSize = `${String(rootSizeForBody(body))}px`;
}

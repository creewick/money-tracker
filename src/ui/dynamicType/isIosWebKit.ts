export function isIosWebKit(): boolean {
  return CSS.supports('-webkit-touch-callout', 'none');
}

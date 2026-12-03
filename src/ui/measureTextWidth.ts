const FALLBACK_CHAR_WIDTH = 10;

let context: CanvasRenderingContext2D | null | undefined;

export function measureTextWidth(text: string, font: string): number {
  context ??= document.createElement('canvas').getContext('2d');
  if (context === null) return text.length * FALLBACK_CHAR_WIDTH;
  context.font = font;
  return context.measureText(text).width;
}

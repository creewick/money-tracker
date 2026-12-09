import { findPaletteColor } from '../../domain/palette/findPaletteColor';
import { paletteCss } from '../../ui/paletteCss';
import type { LookContext } from './LookContext';
import { subjectAppearance } from './subjectAppearance';
import type { TrendLook } from './TrendLook';

export function findTrendLook(subject: string, ctx: LookContext): TrendLook {
  const { name, icon, color } = subjectAppearance(subject, ctx);
  const { hue, chroma } = findPaletteColor(color);
  return { name, icon, hue, chroma, color: paletteCss(color) };
}

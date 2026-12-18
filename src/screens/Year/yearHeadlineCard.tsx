import { gaugeHue } from '../../charts/gaugeHue';
import { shareAngle } from '../../charts/shareAngle';
import { yearVerdict } from '../../domain/year/yearVerdict';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { gaugeShare } from '../Summary/cards/gaugeShare';
import { incomeExpenseArt } from '../Summary/cards/incomeExpenseArt';
import { HeadlineValue } from './HeadlineValue';
import type { YearFigures } from './YearFigures';
import { YEAR_LOOKS } from './YEAR_LOOKS';

export function yearHeadlineCard(figures: YearFigures, onOpen: () => void): GlassCardProps {
  const { totals } = figures;
  const hue = gaugeHue(shareAngle(gaugeShare(totals)));
  const [children, art] = [<HeadlineValue figures={figures} />, incomeExpenseArt(totals, null)];
  const foot = yearVerdict(totals) ?? undefined;
  return { ...YEAR_LOOKS.totals, hue, children, art, foot, onOpen };
}

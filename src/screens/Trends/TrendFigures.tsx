import type { Trend } from '../../domain/trends/Trend';
import { CardCaption } from '../../ui/GlassCard/CardCaption';
import { Columns } from '../../ui/Columns/Columns';
import { TREND_CAPTIONS } from './TREND_TEXTS';
import { trendColumnItems } from './trendColumnItems';

export function TrendFigures({ trend }: { trend: Trend }): React.JSX.Element {
  return (
    <>
      <CardCaption>{TREND_CAPTIONS[trend.kind]}</CardCaption>
      <Columns items={trendColumnItems(trend)} />
    </>
  );
}

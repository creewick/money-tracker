import { Donut } from '../../charts/Donut';
import { sumYearMerchants } from '../../domain/year/sumYearMerchants';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { ShareLines } from '../../ui/ShareLines/ShareLines';
import { merchantDonutParts } from './merchantDonutParts';
import { merchantHue } from './merchantHue';
import { merchantShareLines } from './merchantShareLines';
import type { YearData } from './YearData';

export function yearMerchantsCard(data: YearData, onOpen: () => void): GlassCardProps {
  const rows = sumYearMerchants(data);
  const children = <ShareLines lines={merchantShareLines(rows, data.categories)} />;
  const art = <Donut parts={merchantDonutParts(rows, data.categories)} />;
  const look = { id: 'merchants', title: 'Продавцы', ...merchantHue(rows, data.categories) };
  return { ...look, children, art, onOpen };
}

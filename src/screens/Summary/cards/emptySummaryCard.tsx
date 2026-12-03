import { CardCaption } from '../../../ui/GlassCard/CardCaption';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';

export function emptySummaryCard(openBrowse: () => void): GlassCardProps {
  const children = (
    <CardCaption>
      Загрузите выписку Kaspi в разделе «Обзор» — здесь появятся баланс и операции
    </CardCaption>
  );
  return { title: 'Счета', hue: CARD_HUES.operations, children, art: null, onOpen: openBrowse };
}

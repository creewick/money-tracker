import { weekdayTitle } from '../../domain/year/weekdayTitle';
import { CardCaption } from '../../ui/GlassCard/CardCaption';
import { CardValue } from '../../ui/GlassCard/CardValue';

export function WeekdaysValue({ top }: { top: number }): React.JSX.Element {
  return (
    <>
      <CardValue>{weekdayTitle(top)}</CardValue>
      <CardCaption>больше всего трат</CardCaption>
    </>
  );
}

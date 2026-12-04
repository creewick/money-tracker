import { DAY_FORMS } from '../../../domain/format/DAY_FORMS';
import { plural } from '../../../domain/format/plural';
import type { Payday } from '../../../domain/payday/Payday';
import { paydayCaption } from '../../../domain/payday/paydayCaption';
import { ValueWithCaption } from '../../../ui/GlassCard/ValueWithCaption';
import { PaydayVerdict } from './PaydayVerdict';

export function PaydayValue({ payday }: { payday: Payday }): React.JSX.Element {
  const { days, date } = payday;
  const [value, unit] = days === 0 ? ['Сегодня'] : [String(days), plural(days, DAY_FORMS)];
  return (
    <>
      <ValueWithCaption value={value} unit={unit} caption={paydayCaption(date)} />
      <PaydayVerdict payday={payday} />
    </>
  );
}

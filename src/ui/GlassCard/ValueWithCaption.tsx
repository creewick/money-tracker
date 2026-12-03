import { CardCaption } from './CardCaption';
import { CardValue } from './CardValue';

type Props = { value: string; unit?: string | undefined; caption: string };

export function ValueWithCaption({ value, unit, caption }: Props): React.JSX.Element {
  return (
    <>
      <CardValue unit={unit}>{value}</CardValue>
      <CardCaption>{caption}</CardCaption>
    </>
  );
}

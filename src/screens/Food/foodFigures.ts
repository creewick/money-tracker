import { formatMoney } from '../../domain/format/formatMoney';
import { foodShareText } from './foodShareText';

type Figures = { share: string; amount: string };

export function foodFigures(amount: number, base: number): Figures {
  return { share: foodShareText(amount, base), amount: formatMoney(amount) };
}

import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';

const COUNTED = /(\d+) \[([^\]]+)\]/g;

export function declineWords(text: string): string {
  return text.replace(COUNTED, (_, count: string, forms: string) => {
    const [one = '', few = '', many = ''] = forms.split('|');
    return `${count}${NBSP}${plural(Number(count), [one, few, many])}`;
  });
}

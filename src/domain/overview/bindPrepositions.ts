import { NBSP } from '../format/NBSP';

const PREPOSITIONS =
  'в|во|на|с|со|к|ко|у|о|об|от|до|за|по|из|без|для|при|про|над|под|перед|через|после|между|около|вместо|кроме|сверх|вне';
const HANGING = new RegExp(`(?<![а-яё])(${PREPOSITIONS}) `, 'gi');

export function bindPrepositions(text: string): string {
  return text.replace(HANGING, `$1${NBSP}`);
}

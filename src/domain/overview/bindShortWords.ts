import { NBSP } from '../format/NBSP';

const PREPOSITIONS =
  'в|во|на|с|со|к|ко|у|о|об|от|до|за|по|из|без|для|при|про|над|под|перед|через|после|между|около|вместо|кроме|сверх|вне';
const CONJUNCTIONS = 'и|а|но|да|или|что|чем|как|если|чтобы|не|ни';
const HANGING = new RegExp(`(?<![а-яё])(${PREPOSITIONS}|${CONJUNCTIONS}) `, 'gi');

export function bindShortWords(text: string): string {
  return text.replace(HANGING, `$1${NBSP}`);
}

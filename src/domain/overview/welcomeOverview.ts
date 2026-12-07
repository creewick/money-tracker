import { bindShortWords } from './bindShortWords';
import type { OverviewText } from './OverviewText';

const GREETING = 'Привет';
const TEXT = 'Это пример данных. Они удалятся, когда ты загрузишь выписку во вкладке Обзор.';

export function welcomeOverview(firstName: string): OverviewText {
  const name = firstName.trim();
  const title = name === '' ? GREETING : `${GREETING}, ${name}`;
  return { title, text: bindShortWords(TEXT) };
}

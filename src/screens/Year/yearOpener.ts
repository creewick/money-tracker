import { bindScreen } from '../../app/bindScreen';
import type { YearTopic } from '../../domain/year/YearTopic';
import type { YearData } from './YearData';

export function yearOpener({ open, year }: YearData, topic: YearTopic): () => void {
  return bindScreen(open, { name: 'yearTopic', topic, year });
}

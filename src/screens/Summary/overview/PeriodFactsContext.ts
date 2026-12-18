import { createContext } from 'react';
import type { PeriodFacts } from '../../../domain/overview/PeriodFacts';

export const PeriodFactsContext = createContext<PeriodFacts | null>(null);

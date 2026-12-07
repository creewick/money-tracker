import { createContext } from 'react';
import type { OverviewInput } from '../../../domain/overview/OverviewInput';

export const OverviewSource = createContext<OverviewInput | null>(null);

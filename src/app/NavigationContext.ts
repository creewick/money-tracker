import { createContext } from 'react';
import type { Navigation } from './Navigation';

export const NavigationContext = createContext<Navigation | null>(null);

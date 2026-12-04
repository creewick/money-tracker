import { createValueStore } from '../createValueStore';

export const dataKeyState = createValueStore<CryptoKey | null>(null);

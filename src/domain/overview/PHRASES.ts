import { FOOD_PHRASES } from './phrases/FOOD_PHRASES';
import { PHRASES_1 } from './phrases/PHRASES_1';
import { PHRASES_2 } from './phrases/PHRASES_2';
import { PHRASES_3 } from './phrases/PHRASES_3';
import { PHRASES_4 } from './phrases/PHRASES_4';
import { PHRASES_5 } from './phrases/PHRASES_5';
import { PHRASES_6 } from './phrases/PHRASES_6';
import { PHRASES_7 } from './phrases/PHRASES_7';
import { PHRASES_8 } from './phrases/PHRASES_8';
import { PHRASES_9 } from './phrases/PHRASES_9';
import { PHRASES_10 } from './phrases/PHRASES_10';
import { PHRASES_11 } from './phrases/PHRASES_11';
import { PHRASES_12 } from './phrases/PHRASES_12';
import type { PhraseBook } from './PhraseBook';

export const PHRASES: PhraseBook = {
  ...FOOD_PHRASES,
  ...PHRASES_1,
  ...PHRASES_2,
  ...PHRASES_3,
  ...PHRASES_4,
  ...PHRASES_5,
  ...PHRASES_6,
  ...PHRASES_7,
  ...PHRASES_8,
  ...PHRASES_9,
  ...PHRASES_10,
  ...PHRASES_11,
  ...PHRASES_12,
};

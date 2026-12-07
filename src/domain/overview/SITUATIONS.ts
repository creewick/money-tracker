import { attentionSituations } from './situations/attentionSituations';
import { balanceSituations } from './situations/balanceSituations';
import { calendarSituations } from './situations/calendarSituations';
import { categorySituations } from './situations/categorySituations';
import { daySituations } from './situations/daySituations';
import { depositSituations } from './situations/depositSituations';
import { fallbackSituations } from './situations/fallbackSituations';
import { foodSituations } from './situations/foodSituations';
import { habitSituations } from './situations/habitSituations';
import { incomeSituations } from './situations/incomeSituations';
import { merchantSituations } from './situations/merchantSituations';
import { outlookSituations } from './situations/outlookSituations';
import { paceSituations } from './situations/paceSituations';
import { paidSituations } from './situations/paidSituations';
import { paymentSituations } from './situations/paymentSituations';
import { priceSituations } from './situations/priceSituations';
import { purchaseSituations } from './situations/purchaseSituations';
import { recapSituations } from './situations/recapSituations';
import { regularSituations } from './situations/regularSituations';
import { ruleSituations } from './situations/ruleSituations';
import { salarySituations } from './situations/salarySituations';
import { savingsSituations } from './situations/savingsSituations';
import { urgentSituations } from './situations/urgentSituations';
import { weekSituations } from './situations/weekSituations';
import { weekendSituations } from './situations/weekendSituations';
import type { Situation } from './Situation';

export const SITUATIONS: readonly Situation[] = [
  ...attentionSituations,
  ...balanceSituations,
  ...calendarSituations,
  ...categorySituations,
  ...daySituations,
  ...depositSituations,
  ...fallbackSituations,
  ...foodSituations,
  ...habitSituations,
  ...incomeSituations,
  ...merchantSituations,
  ...outlookSituations,
  ...paceSituations,
  ...paidSituations,
  ...paymentSituations,
  ...priceSituations,
  ...purchaseSituations,
  ...recapSituations,
  ...regularSituations,
  ...ruleSituations,
  ...salarySituations,
  ...savingsSituations,
  ...urgentSituations,
  ...weekSituations,
  ...weekendSituations,
];
